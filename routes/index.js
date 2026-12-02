const express = require('express');
const router = express.Router();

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
  res.render('index', {
    title: 'Home',
    activePage: 'home',
    featuredDonuts: menuData.donuts.slice(0, 3)
  });
});

/* GET Menu Page */
router.get('/menu', (req, res) => {
  res.render('menu', {
    title: 'Menu',
    activePage: 'menu',
    menu: menuData
  });
});

/* GET About Us Page */
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Us',
    activePage: 'about'
  });
});

module.exports = router;

// var express = require('express');
// var router = express.Router();

// /* GET home page. */
// router.get('/', function(req, res, next){
//   try {
//     req.db.query('SELECT * FROM todos;', (err, results) => {
//       if (err) {
//         console.error('Error fetching todos:', err);
//         return res.status(500).send('Error fetching todos');
//       }
//       res.render('index', { title: 'My Simple TODO', todos: results });
//     });
//   } catch (error) {
//     console.error('Error fetching items:', error);
//     res.status(500).send('Error fetching items');
//   }
// });

// router.post('/create', function (req, res, next) {
//     const { task } = req.body;
//     try {
//       req.db.query('INSERT INTO todos (task) VALUES (?);', [task], (err, results) => {
//         if (err) {
//           console.error('Error adding todo:', err);
//           return res.status(500).send('Error adding todo');
//         }
//         console.log('Todo added successfully:', results);
//         // Redirect to the home page after adding
//         res.redirect('/');
//       });
//     } catch (error) {
//       console.error('Error adding todo:', error);
//       res.status(500).send('Error adding todo');
//     }
// });

// router.post('/delete', function (req, res, next) {
//     const { id } = req.body;
//     try {
//       req.db.query('DELETE FROM todos WHERE id = ?;', [id], (err, results) => {
//         if (err) {
//           console.error('Error deleting todo:', err);
//           return res.status(500).send('Error deleting todo');
//         }
//         console.log('Todo deleted successfully:', results);
//         // Redirect to the home page after deletion
//         res.redirect('/');
//     });
//     }catch (error) {
//         console.error('Error deleting todo:', error);
//         res.status(500).send('Error deleting todo:');
//     }
// });

// module.exports = router;