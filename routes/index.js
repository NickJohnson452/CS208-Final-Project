// Load Express and create a modular router for Downtown Donuts pages and comments
const express = require('express');
const router = express.Router();

// Structured menu data passed to the landing page (featured items) and full menu view
const menuData = {
  donuts: [
    { name: 'Classic Glazed', description: 'Our legendary original – light, fluffy, and perfectly glazed', price: '$2.50' },
    { name: 'Maple Bacon Bar', description: 'Rich maple glaze topped with crispy applewood bacon', price: '$3.75' },
    { name: 'Boston Cream', description: 'Bavarian cream filling, dark chocolate ganache topping', price: '$3.50' },
    { name: 'Blueberry Cake', description: 'Dense cake donut bursting with fresh blueberries', price: '$3.25' },
    { name: 'Cinnamon Sugar Twist', description: 'Hand-twisted and tossed in cinnamon sugar', price: '$2.75' },
    { name: 'Strawberry Frosted', description: 'Vanilla donut with strawberry glaze and rainbow sprinkles', price: '$3.00' },
    { name: 'Chocolate Old Fashioned', description: 'Sour cream donut with rich chocolate glaze', price: '$3.25' },
    { name: 'Lemon Poppy Seed', description: 'Bright lemon glaze with poppy seed crunch', price: '$3.50' },
    { name: 'Dulce de Leche', description: 'Caramel cream filled, drizzled with dulce de leche', price: '$3.75' },
    { name: 'PB & J', description: 'Peanut butter glaze with raspberry jam filling', price: '$3.75' }
  ],
  coffee: [
    { name: 'Drip Coffee', description: 'House blend or single origin', sm: '$2.25', md: '$2.75', lg: '$3.25' },
    { name: 'Cold Brew', description: 'Slow-steeped 18 hours, smooth and bold', sm: '$3.50', md: '$4.00', lg: '$4.50' },
    { name: 'Espresso', description: 'Double shot pulled to order', sm: '$3.00', md: '—', lg: '—' },
    { name: 'Americano', description: 'Espresso and hot water, classic and clean', sm: '$3.25', md: '$3.75', lg: '$4.25' },
    { name: 'Latte', description: 'Espresso with steamed milk, choice of milk', sm: '$4.25', md: '$4.75', lg: '$5.25' },
    { name: 'Cappuccino', description: 'Equal parts espresso, steamed milk, foam', sm: '$4.25', md: '$4.75', lg: '$5.25' },
    { name: 'Mocha', description: 'Espresso, chocolate, steamed milk, whipped cream', sm: '$4.75', md: '$5.25', lg: '$5.75' },
    { name: 'Vanilla Chai Latte', description: 'Spiced chai with vanilla and steamed milk', sm: '$4.50', md: '$5.00', lg: '$5.50' }
  ],
  otherDrinks: [
    { name: 'Fresh Squeezed OJ', price: '$3.50' },
    { name: 'Hot Chocolate', price: '$3.75' },
    { name: 'Iced Tea (Sweet / Unsweet)', price: '$2.50' },
    { name: 'Lemonade', price: '$2.75' },
    { name: 'Milk (Whole, Chocolate, Strawberry)', price: '$2.00' },
    { name: 'Apple Cider (Seasonal)', price: '$3.50' }
  ],
  breakfastBites: [
    { name: 'Egg & Cheese Croissant', price: '$5.50' },
    { name: 'Bacon Breakfast Sandwich', price: '$6.25' },
    { name: 'Avocado Toast', price: '$5.75' },
    { name: 'Yogurt Parfait', price: '$4.50' }
  ]
};

/* GET Landing Page */
router.get('/', (req, res) => {
  // Pass only the first 3 donuts as morning favorites on the home page
  res.render('index', {
    title: 'Home',
    activePage: 'home',
    featuredDonuts: menuData.donuts.slice(0, 3)
  });
});

/* GET Menu Page */
router.get('/menu', (req, res) => {
  // Pass all menu categories to views/menu.pug
  res.render('menu', {
    title: 'Menu',
    activePage: 'menu',
    menu: menuData
  });
});

/* GET About Us Page */
router.get('/about', (req, res) => {
  // Render the static story and highlights page
  res.render('about', {
    title: 'About Us',
    activePage: 'about'
  });
});

// Number of customer comments displayed per page on /comments
const COMMENTS_PER_PAGE = 10;

/* GET Customer Comments Page */
router.get('/comments', (req, res) => {
  // Parse the requested ?page= query parameter and default invalid/low values to page 1 
  const requestedPage = parseInt(req.query.page, 10);
  const currentPage = Number.isNaN(requestedPage) || requestedPage < 1 ? 1 : requestedPage;

  // Guard against missing database connection middleware
  if (!req.db || typeof req.db.query !== 'function') {
    return res.status(500).render('comments', {
      title: 'Comments',
      activePage: 'comments',
      comments: [],
      currentPage: 1,
      totalPages: 1,
      totalComments: 0,
      formData: { author_name: '', comment_text: '' },
      errorMessage: 'Unable to connect to the comments database right now. Please try again shortly.',
      successMessage: req.query.submitted === '1' ? 'Thank you! Your comment has been posted.' : null
    });
  }

  // First count total rows so we know how many pages exist
  req.db.query('SELECT COUNT(*) AS total FROM comments', (countErr, countRows) => {
    if (countErr) {
      console.error('Error counting comments:', countErr);
      return res.status(500).render('comments', {
        title: 'Comments',
        activePage: 'comments',
        comments: [],
        currentPage: 1,
        totalPages: 1,
        totalComments: 0,
        formData: { author_name: '', comment_text: '' },
        errorMessage: 'We could not load comments from the database right now.',
        successMessage: null
      });
    }

    // Clamp safePage to totalPages and compute the SQL OFFSET for this page
    const totalComments = countRows && countRows[0] ? countRows[0].total : 0;
    const totalPages = Math.max(1, Math.ceil(totalComments / COMMENTS_PER_PAGE));
    const safePage = Math.min(currentPage, totalPages);
    const offset = (safePage - 1) * COMMENTS_PER_PAGE;

    // Fetch only the comments for the current page, newest first
    req.db.query(
      'SELECT id, author_name, comment_text, created_at FROM comments ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?',
      [COMMENTS_PER_PAGE, offset],
      (selectErr, rows) => {
        if (selectErr) {
          console.error('Error fetching comments:', selectErr);
          return res.status(500).render('comments', {
            title: 'Comments',
            activePage: 'comments',
            comments: [],
            currentPage: 1,
            totalPages: 1,
            totalComments,
            formData: { author_name: '', comment_text: '' },
            errorMessage: 'We encountered a problem retrieving comments.',
            successMessage: null
          });
        }

        // Render comments page along with pagination state and optional confirmation banner
        res.render('comments', {
          title: 'Comments',
          activePage: 'comments',
          comments: rows || [],
          currentPage: safePage,
          totalPages,
          totalComments,
          formData: { author_name: '', comment_text: '' },
          errorMessage: null,
          successMessage: req.query.submitted === '1' ? 'Thank you! Your comment has been posted.' : null
        });
      }
    );
  });
});

/* POST New Customer Comment */
router.post('/comments', (req, res) => {
  // Trim leading/trailing whitespace from submitted fields
  const authorName = typeof req.body.author_name === 'string' ? req.body.author_name.trim() : '';
  const commentText = typeof req.body.comment_text === 'string' ? req.body.comment_text.trim() : '';

  // Reject empty or whitespace-only submissions
  if (!authorName || !commentText) {
    return res.status(400).render('comments', {
      title: 'Comments',
      activePage: 'comments',
      comments: [],
      currentPage: 1,
      totalPages: 1,
      totalComments: 0,
      formData: { author_name: authorName, comment_text: commentText },
      errorMessage: 'Please enter both your name and a comment before submitting.',
      successMessage: null
    });
  }

  // Enforce VARCHAR(80) and VARCHAR(500) column limits before querying MySQL
  if (authorName.length > 80 || commentText.length > 500) {
    return res.status(400).render('comments', {
      title: 'Comments',
      activePage: 'comments',
      comments: [],
      currentPage: 1,
      totalPages: 1,
      totalComments: 0,
      formData: { author_name: authorName, comment_text: commentText },
      errorMessage: 'Names must be 80 characters or fewer and comments must be 500 characters or fewer.',
      successMessage: null
    });
  }

  // Verify database handle is available before inserting
  if (!req.db || typeof req.db.query !== 'function') {
    return res.status(500).render('comments', {
      title: 'Comments',
      activePage: 'comments',
      comments: [],
      currentPage: 1,
      totalPages: 1,
      totalComments: 0,
      formData: { author_name: authorName, comment_text: commentText },
      errorMessage: 'Database connection unavailable. Please try again later.',
      successMessage: null
    });
  }

  // Insert the validated comment using parameterized placeholders to prevent SQL injection
  req.db.query(
    'INSERT INTO comments (author_name, comment_text) VALUES (?, ?)',
    [authorName, commentText],
    (insertErr) => {
      if (insertErr) {
        console.error('Error inserting comment:', insertErr);
        return res.status(500).render('comments', {
          title: 'Comments',
          activePage: 'comments',
          comments: [],
          currentPage: 1,
          totalPages: 1,
          totalComments: 0,
          formData: { author_name: authorName, comment_text: commentText },
          errorMessage: 'Could not save your comment right now. Please try again.',
          successMessage: null
        });
      }

      // Redirect back to page 1 so the newly posted comment appears at the top
      res.redirect('/comments?page=1&submitted=1');
    }
  );
});

module.exports = router;