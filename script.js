
// 1. Reveal sections smoothly when scrolling
const sections = document.querySelectorAll(".section, .hero");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// 2. Highlight the navigation link for the current section
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    document.querySelectorAll("main section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
});

// 3. Console message
console.log("Shubham's portfolio is running successfully!");
