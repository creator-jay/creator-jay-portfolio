
/* =================================
   ENABLE JAVASCRIPT STYLING
================================= */

document.documentElement.classList.add("js-enabled");

/* =================================
   DARK / LIGHT THEME
================================= */

const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;

function applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);

    if (theme === "dark") {
        themeToggle.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
    } else {
        themeToggle.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }
}

// Load saved theme, or use dark mode by default.

let savedTheme = "dark";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
    savedTheme = "dark";
}

applyTheme(savedTheme);

// Toggle theme when the floating button is clicked.

themeToggle.addEventListener("click", () => {
    const currentTheme = htmlElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    applyTheme(newTheme);

    try {
        localStorage.setItem("portfolio-theme", newTheme);
    } catch (error) {
        // Theme still works if storage is unavailable.
    }
});

/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

const navLinks = navMenu.querySelectorAll("a");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a navigation link.

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.textContent = "☰";
    });
});

/* =================================
   AUTOMATIC COPYRIGHT YEAR
================================= */

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();

/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });

} else {

    // Fallback: show everything if animations aren't supported.

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}
