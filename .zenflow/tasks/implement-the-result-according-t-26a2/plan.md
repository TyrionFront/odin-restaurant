# Restaurant Page — Implementation Plan

Build a tabbed restaurant page using webpack ES modules per TO_DO.md.
Files: template.html, index.js, home.js, menu.js, contact.js, styles.css.

### [x] Step: Setup HTML skeleton
- Create src/template.html with <header>, <nav> buttons (Home, Menu, Contact), and <div id="content">

### [x] Step: Create CSS styles
- Create src/styles.css with full restaurant design (Playfair Display + Lato fonts, dark header, card layouts, responsive grid)

### [x] Step: Implement tab modules
- Create src/home.js — hero section with image, headline, description, feature cards; export loadHome()
- Create src/menu.js — menu data (Antipasti, Pasta, Secondi, Dolci) rendered as image cards; export loadMenu()
- Create src/contact.js — contact details + reservation form; export loadContact()

### [x] Step: Implement index.js with tab-switching logic
- Import all modules and styles
- Add click listeners to nav buttons: clear content, set active class, call correct module
- Load home on initial page load

### [x] Step: Verify build
- webpack compiled successfully with exit code 0
