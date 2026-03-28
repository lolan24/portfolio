/**
 * @file script.js
 * @course ISS-S26-A2
 * @author 2025113009
 */

const themeBtn = document.getElementById("themeToggle");

if (themeBtn) {
    themeBtn.onclick = () => {
        document.body.classList.toggle("light");

        const isLight = document.body.classList.contains("light");
        localStorage.setItem("user-theme", isLight ? "light" : "dark");
    };
}

if (localStorage.getItem("user-theme") === "light") {
    document.body.classList.add("light");
}

/* TIMELINE (B2 FEATURE) */
const timeline = document.getElementById("timeline");

if (timeline) {
    timeline.addEventListener("click", (e) => {
        const item = e.target.closest("li");
        if (!item) return;

        item.classList.toggle("active");

        const isExpanded = item.classList.contains("active");
        item.setAttribute("aria-expanded", isExpanded);
    });
}

const aboutSection = document.querySelector(".about-text");

if (aboutSection) {
    window.addEventListener("scroll", () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        sessionStorage.setItem("reading-progress", scrolled);
    });
}

/* CONTACT FORM */
const contactForm = document.getElementById("ContactForm");
const responseMsg = document.getElementById("response");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[name="username"]').value;
        const email = contactForm.querySelector('input[name="email"]').value;
        const message = contactForm.querySelector('textarea[name="message"]').value;

        if (name && email && message) {
            responseMsg.textContent = "Thanks, I will get back to you soon!";
            responseMsg.style.color = "var(--text-primary)"; // FIXED
            contactForm.reset();
        }
    });
}

/* SCROLL ANIMATION */
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
        }
    });
}, observerOptions);

document.querySelectorAll("section").forEach(section => {
    observer.observe(section);
});