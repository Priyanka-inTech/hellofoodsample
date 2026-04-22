/* ================= MOBILE NAV TOGGLE ================= */
const navbar = document.querySelector(".navbar ul");
const menuToggle = document.createElement("div");

menuToggle.classList.add("menu-toggle");
menuToggle.innerHTML = "☰";
document.querySelector(".header .container").appendChild(menuToggle);

menuToggle.addEventListener("click", () => {
if (navbar.style.display === "flex") {
navbar.style.display = "none";
} else {
navbar.style.display = "flex";
}
});

/* ================= SMOOTH SCROLL ================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener("click", function (e) {
e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    target.scrollIntoView({
        behavior: "smooth"
    });

    // close menu on mobile after click
    if (window.innerWidth <= 768) {
        navbar.style.display = "none";
    }
});


});

/* ================= NAVBAR SHADOW ON SCROLL ================= */
window.addEventListener("scroll", () => {
const header = document.querySelector(".header");


if (window.scrollY > 50) {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
} else {
    header.style.boxShadow = "none";
}


});
