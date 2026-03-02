import { toHtmlElement } from "./toHtmlElement.mjs";

const NAV_LINKS = [
    { label: "Home", url: "index.html" },
    { label: "Projects", url: "projects.html" },
];

function renderHeader() {
    const linksHtml = NAV_LINKS.map(
        (link) => `<li><a href="${link.url}">${link.label}</a></li>`
    ).join("");

    const headerEl = toHtmlElement(`
        <header class="site-header">
            <div class="container">
                <div class="header-row">
                    <a class="brand" href="index.html">Luca Verweyen</a>
                    <nav class="site-nav" aria-label="Primary">
                        <ul class="nav-links">
                            ${linksHtml}
                        </ul>
                    </nav>
                    <div class="header-controls">
                        <label class="dark-mode-label">
                            <input type="checkbox" autocomplete="off" />
                            Dark mode
                        </label>
                        <button class="menu-toggle" aria-label="Toggle navigation menu">
                            ☰ Menu
                        </button>
                    </div>
                </div>
            </div>
        </header>
    `);

    const menuButton = headerEl.querySelector(".menu-toggle");
    const siteNav = headerEl.querySelector(".site-nav");

    menuButton.addEventListener("click", () => {
        siteNav.classList.toggle("open");
    });

    // Close menu on clicks outside the header (without stopPropagation)
    document.body.addEventListener("click", (event) => {
        if (!headerEl.contains(event.target)) {
            siteNav.classList.remove("open");
        }
    });

    const darkModeCheckbox = headerEl.querySelector(
        '.dark-mode-label input[type="checkbox"]'
    );

    darkModeCheckbox.addEventListener("change", () => {
        if (darkModeCheckbox.checked) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("darkMode", "true");
        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("darkMode", "false");
        }
    });

    // Restore dark mode preference from localStorage
    if (localStorage.getItem("darkMode") === "true") {
        darkModeCheckbox.checked = true;
        document.body.classList.add("dark-mode");
    }

    return headerEl;
}

const headerEl = renderHeader();
const main = document.querySelector("main");
if (main) {
    main.before(headerEl);
} else {
    document.body.prepend(headerEl);
}
