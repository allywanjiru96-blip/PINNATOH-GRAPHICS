/* =========================
   PINNATOH GRAPHICS.CSS
   ============// ==========================
// SCRIPT.JS
// ==========================


/* ==========================
   1. NAVIGATION / MENU
========================== */
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}


/* ==========================
   2. SMOOTH SCROLLING
========================== */
const links = document.querySelectorAll("nav ul li a");

links.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: "smooth"
            });
        }
    });
});


/* ==========================
   3. FORM HANDLING (CONTACT)
==========================