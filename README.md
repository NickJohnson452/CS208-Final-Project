# Downtown Donuts — CS208 Web Design Final Project

A full-stack, multi-page web application prototype built for **Downtown Donuts**, a family-owned neighborhood donut and coffee shop serving the community since 1992. Built with **Node.js**, **Express**, **Pug**, **MySQL (`mysql2`)**, and **100% hand-written CSS**, the application includes a brand landing page, a full categorized menu, a company story page, and a database-backed customer comment wall with server-side pagination and input validation.

---

## Project Overview & Route Map

| Route | Method | Template | Purpose & Key Features |
| :--- | :--- | :--- | :--- |
| `/` | `GET` | `views/index.pug` | Landing page featuring the Dark Green & Saffron brand hero, daily hours, address/phone, three signature morning favorites, and online delivery CTAs (UberEats, DoorDash, GrubHub). |
| `/menu` | `GET` | `views/menu.pug` | Complete menu organized into Signature Donuts, Donut Holes callout, Coffee pricing table (SM/MD/LG) with add-ons, Other Drinks, Breakfast Bites, and catering contact details. |
| `/about` | `GET` | `views/about.pug` | Brand history since 1992, early-morning baking philosophy, key shop milestones, and direct links to the menu and customer comment wall. |
| `/comments` | `GET` | `views/comments.pug` | Reads customer comments from MySQL ordered newest-first, paginates at 10 comments per page (`Page X of Y`), and displays status/validation feedback. |
| `/comments` | `POST` | `views/comments.pug` | Validates, trims, and inserts new customer comments into MySQL using parameterized queries, then redirects cleanly to `/comments?page=1&submitted=1`. |

---

## Setup Instructions

To set up the database, run the `install_db.sh` script. This script will install
MariaDB and start the server running. You only need to run this script once per
Codespace.


```bash
./setup_scripts/install_db.sh
```

Use the following for questions that the script asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Set the password to 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

Test to make sure the db is running:

```bash
sudo service mariadb status
```

You should see something similar to what is shown below.
```
* /usr/bin/mariadb-admin  Ver 10.0 Distrib 10.11.13-MariaDB, for debian-linux-gnu on x86_64
Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

Server version          10.11.13-MariaDB-0ubuntu0.24.04.1
Protocol version        10
Connection              Localhost via UNIX socket
UNIX socket             /run/mysqld/mysqld.sock
Uptime:                 10 min 23 sec

Threads: 1  Questions: 90  Slow queries: 0  Opens: 33  Open tables: 26  Queries per second avg: 0.144
```

Create the initial tables:

```bash
mysql -u root -p < setup_scripts/create_comments_table.sql
```
Check to make sure the tables were created correctly

```bash
mysql -u root -p -e 'show databases;'
```

```
Enter password:
+--------------------+
| Database           |
+--------------------+
| cs208demo          |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```
## Design Decisions

Brand Color & High-Contrast Surface:

The client brief specified a four-color brand palette: Dark Green (#10291D), Saffron (#F7C64A), Seasalt (#F7F7F7), and Cool Gray (#8F989E). Rather than scattering all four colors evenly, I assigned roles to the colors: 
1. Dark Green anchors the navigation header, page banners, and footer
2. Saffron highlights key points such as the brand script, primary buttons, and navigation
3. Seasalt (#F7F7F7) paired with white cards (#FFFFFF) and dark charcoal text (#141816) helps keep menus and customer comments comfortable to read with a strong contrast.

## Edge Cases

Empty or Whitespace-Only Form Submissions:

- In `POST /comments`, both `author_name` and `comment_text` are normalized with `.trim()` before checking for empty values. If a visitor submits only spaces, tabs, or newlines in either field, `.trim()` reduces the input to 
an empty string (`""`), the server rejects the submission with HTTP `400`, renders a friendly `role="alert"` error message asking for both a name and a comment, and preserves the submitted values in `formData`.


Unreachable Server or Database / API Failure:

- If the MySQL database is unreachable, `req.db` is unavailable, or a `COUNT` / `SELECT` / `INSERT` returns an error, the route handlers in `routes/index.js` catch the error, log it to the server console, and render 
`views/comments.pug` with an appropriate HTTP status (`500`) and a clear, alert banner rather than crashing the express server or exposing raw stack traces. If the Express server itself is unrechable or the network 
conection drops, the browser displays a standard connection error without breaking the rest of the application.

Extremely Long Input (e.g., 10,000 Characters):

- The form fields in `views/comments.pug` include client-side `maxlength` constraints `maxlength="80"` for `author_name` and `maxlength="500"` for `comment_text`, and `POST /comments` also checks `authorName.length > 80 ||  
commentText.length > 500 `on the server before running` INSERT INTO comments `. If someone bypasses browser limits or submits a 10,000-character payload, the server blocks it with HTTP` 400`, displays a clear length-limit 
error message, and prevents MySQL from throwing a error or storing oversized strings.

Rapid Double-Clicks on the Submit Button:

- In `POST /comments`, valid submissions follow the Post/Redirect/Get pattern (`res.redirect('/comments?page=1&submitted=1')`), which helps prevent duplicate form resubmisions when the user refreshes the resulting page. You 
can further strengthen rapid double-click protection in `views/comments.pug` (or with a small script in `public/javascripts/`) by disabling the submit button and changing its label on `submit` so a second click cannot fire 
before the request completes and if you want to prevent identical back-to-back database entries during quick testing, you can also check for an identicl recent comments or add appropriate database constraints.



## Challenges & Learnings

Creating a comments table: 

- Problem: I strugled with initializing a comments table and creating a table through the terminal with the command promts
- Solution: The way I solved the problem was following the structure of the original table provided with the example code. Doing so has helped me with a lot of the process

Getting the layout of the comments page correct:

- Problem: Making the boxes of the name and comments fit in the apropriate place.
- Solution: I structured the page around a two-column `.comments-layout` grid and placed the name input, comment textarea, and submit button inside a dedicated `.comment-form-card` container.

## Citations

- Google Fonts — Italianno and Montserrat web font stylesheets (https://fonts.google.com/)
- Pug Template Documentation — Template inheritance (extends / block), iteration (each), conditionals, and automatic output escaping (https://pugjs.org/api/getting-started.html)
- Express.js Official Documentation — Application routing, middleware setup, res.render(), and res.redirect() (https://expressjs.com/en/guide/routing.html)
- MDN Web Docs — CSS Grid Layout, Flexbox, CSS Custom Properties (var()), inline SVG scaling, and accessible form labels / ARIA live regions (https://developer.mozilla.org/)



