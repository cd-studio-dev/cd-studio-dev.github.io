
/* =================================
   PORTFOLIO - CHAKIB DIFI
================================= */

// Animation d'apparition des sections

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});

// Année automatique dans le footer

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

console.log("Portfolio de Chakib Difi chargé !");
