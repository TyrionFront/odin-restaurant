# Restaurant Page — To-Do List

## Setup

-   [ ] Set up an HTML skeleton inside `src/template.html`.

    -   Inside `<body>`, add a `<header>` element containing a `<nav>` with **buttons** (not links!) for different tabs (e.g. **Home**, **Menu**, **About**).
    -   Below `<header>`, add a single `<div id="content">`.

-   [ ] Inside `src/index.js`, write a `console.log` or `alert` statement, then run:
    ```bash
    npx webpack serve
    ```
    Open [http://localhost:8080](http://localhost:8080) and verify your JavaScript is running.

---

## Initial Content

-   [ ] Inside `div#content`, create a homepage for your restaurant.

    -   Include an image, headline, and some descriptive text.
    -   Hard-coding into HTML at this stage is acceptable just to preview the layout.
    -   Get from the Internet all images that you will need and save them in a dedicated folder.

-   [ ] Remove all content inside `div#content` from the HTML, keeping the `<header>`, `<nav>`, and an empty `<div id="content">`.
    -   Re-create all content **using JavaScript only** by appending elements to `div#content` on page load.
    -   Place the initial page-load function inside its **own module**, then import and call it from `index.js`.

---

## Tabbed Navigation

-   [ ] Set up tabbed browsing for the **Menu** and **Contact** pages.

    > You may reference the [student's live preview site](https://web.archive.org/web/20221024060550/https://eckben.github.io/bearysBreakfastBar/) for visual inspiration.

-   [ ] Place the contents of each tab inside its **own module**.

    -   Each module should export a function that:
        1. Creates a `<div>` element.
        2. Adds the appropriate content and styles.
        3. Appends the element to the DOM.

-   [ ] Write the **tab-switching logic** inside `index.js`.
    -   Add event listeners to each navbar button that:
        1. Clears the current contents of `div#content`.
        2. Calls the correct tab module to repopulate it.

## Final adjustment

Check currently installed `devDependencies` afterwards and remove any redundant ones.
