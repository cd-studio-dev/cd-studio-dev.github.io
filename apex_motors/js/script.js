
// ====================================
// APEX MOTORS - CATALOGUE AUTOMOBILE
// ====================================

const cars = [
    {
        id: 1,
        brand: "Ferrari",
        name: "SF90 Stradale",
        price: 490000,
        power: 1000,
        year: 2024,
        engine: "V8 Hybride",
        image: "images/ferrari-sf90.jpg"
    },
    {
        id: 2,
        brand: "Ferrari",
        name: "812 Superfast",
        price: 350000,
        power: 800,
        year: 2023,
        engine: "V12",
        image: "images/ferrari-812.jpg"
    },
    {
        id: 3,
        brand: "Lamborghini",
        name: "Revuelto",
        price: 550000,
        power: 1015,
        year: 2025,
        engine: "V12 Hybride",
        image: "images/lamborghini-revuelto.jpg"
    },
    {
        id: 4,
        brand: "Lamborghini",
        name: "Huracán STO",
        price: 330000,
        power: 640,
        year: 2023,
        engine: "V10",
        image: "images/lamborghini-huracan.jpg"
    },
    {
        id: 5,
        brand: "Porsche",
        name: "911 GT3 RS",
        price: 280000,
        power: 525,
        year: 2024,
        engine: "Flat-6",
        image: "images/porsche-gt3rs.jpg"
    },
    {
        id: 6,
        brand: "Porsche",
        name: "911 Turbo S",
        price: 250000,
        power: 650,
        year: 2024,
        engine: "Flat-6 Biturbo",
        image: "images/porsche-turbo.jpg"
    },
    {
        id: 7,
        brand: "McLaren",
        name: "750S",
        price: 320000,
        power: 750,
        year: 2024,
        engine: "V8 Biturbo",
        image: "images/mclaren-750s.jpg"
    },
    {
        id: 8,
        brand: "McLaren",
        name: "Senna",
        price: 1200000,
        power: 800,
        year: 2019,
        engine: "V8 Biturbo",
        image: "images/mclaren-senna.jpg"
    },
    {
        id: 9,
        brand: "Bugatti",
        name: "Chiron",
        price: 3500000,
        power: 1500,
        year: 2023,
        engine: "W16",
        image: "images/bugatti-chiron.jpg"
    },
    {
        id: 10,
        brand: "Bugatti",
        name: "Tourbillon",
        price: 3800000,
        power: 1800,
        year: 2026,
        engine: "V16 Hybride",
        image: "images/bugatti-tourbillon.jpg"
    },
    {
        id: 11,
        brand: "Rolls-Royce",
        name: "Phantom",
        price: 520000,
        power: 571,
        year: 2024,
        engine: "V12",
        image: "images/rolls-phantom.jpg"
    },
    {
        id: 12,
        brand: "Rolls-Royce",
        name: "Cullinan",
        price: 420000,
        power: 571,
        year: 2025,
        engine: "V12",
        image: "images/rolls-cullinan.jpg"
    }
];

// ELEMENTS HTML

const carGrid = document.getElementById("carGrid");
const filters = document.querySelectorAll(".filter");
const sortPrice = document.getElementById("sortPrice");

const modal = document.getElementById("carModal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");

let selectedBrand = "all";

// FORMAT DES PRIX

function formatPrice(price) {
    return new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
    }).format(price);
}

// AFFICHAGE DES VOITURES

function displayCars() {

    let filteredCars = [...cars];

    if (selectedBrand !== "all") {
        filteredCars = filteredCars.filter(
            car => car.brand === selectedBrand
        );
    }

    if (sortPrice.value === "asc") {
        filteredCars.sort((a, b) => a.price - b.price);
    }

    if (sortPrice.value === "desc") {
        filteredCars.sort((a, b) => b.price - a.price);
    }

    carGrid.innerHTML = filteredCars.map(car => `
        <article class="car-card">

            <div class="car-image">
                <img src="${car.image}"
                     alt="${car.brand} ${car.name}"
                     loading="lazy">
            </div>

            <div class="car-info">

                <span class="car-brand">
                    ${car.brand}
                </span>

                <h3>${car.name}</h3>

                <div class="car-specs">
                    <span>${car.power} ch</span>
                    <span>${car.year}</span>
                    <span>${car.engine}</span>
                </div>

                <div class="car-price">
                    ${formatPrice(car.price)}
                </div>

                <button class="details-btn"
                        onclick="showDetails(${car.id})">
                    Découvrir le véhicule
                </button>

            </div>

        </article>
    `).join("");
}

// FILTRES PAR MARQUE

filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedBrand = button.dataset.brand;

        displayCars();
    });

});

// TRI PAR PRIX

sortPrice.addEventListener("change", displayCars);

// FICHE DETAILLEE


function showDetails(id) {

    const car = cars.find(item => item.id === id);

    if (!car) return;

    const model = car.image
    .replace("images/", "models_optimises/")
    .replace(/\.(jpg|jpeg|webp|png)$/i, ".glb");

    modalDetails.innerHTML = `

        <div class="viewer-label">
            SHOWROOM INTERACTIF 3D
        </div>

        <model-viewer
            src="${model}"
            poster="${car.image}"
            alt="${car.brand} ${car.name}"
            camera-controls
            auto-rotate
            auto-rotate-delay="1000"
            rotation-per-second="20deg"
            shadow-intensity="1"
            exposure="1.2"
            touch-action="pan-y">
        </model-viewer>

        <p class="viewer-instructions">
            Faites glisser pour tourner • Molette pour zoomer
        </p>

        <span class="car-brand">${car.brand}</span>

        <h2>${car.name}</h2>

        <div class="car-price">
            ${formatPrice(car.price)}
        </div>

        <p>Année : ${car.year}</p>
        <p>Puissance : ${car.power} chevaux</p>
        <p>Motorisation : ${car.engine}</p>

        <br>

        <a href="#contact"
           class="btn"
           onclick="hideModal()">
            Demander des informations
        </a>
    `;

    const viewer = modalDetails.querySelector("model-viewer");
    setupColorConfigurator(viewer);
    setupFullscreen(viewer);
    viewer.addEventListener("error", () => {
        viewer.outerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <p>Modèle 3D indisponible.</p>
        `;
    });

    modal.classList.add("active");

    document.body.style.overflow = "hidden";
}


// FERMETURE DE LA FICHE

function hideModal() {

    modal.classList.remove("active");

    document.body.style.overflow = "";
}

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", event => {

    if (event.target === modal) {
        hideModal();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        hideModal();
    }

});

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// FORMULAIRE DE DEMONSTRATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    alert(
        "Merci pour votre intérêt ! " +
        "Ce formulaire est une démonstration. " +
        "Aucun message réel n'a été envoyé."
    );

    contactForm.reset();

});

// LANCEMENT DU CATALOGUE

displayCars();

// ====================================
// CONFIGURATEUR DE COULEURS 3D
// ====================================

function setupColorConfigurator(viewer) {

    const panel = document.createElement("div");

    panel.className = "color-configurator";

    panel.innerHTML = `
        <h3>PERSONNALISEZ VOTRE VÉHICULE</h3>

        <div class="color-options"></div>

        <p class="color-status">
            Cliquez sur la carrosserie pour la sélectionner.
        </p>

        <br>

        <button class="details-btn reset-color">
            Couleur d'origine
        </button>
    `;

    viewer.after(panel);

    const colors = [
        { name: "Rouge", value: "#cc0000" },
        { name: "Noir", value: "#111111" },
        { name: "Blanc", value: "#ffffff" },
        { name: "Bleu", value: "#1649bf" },
        { name: "Argent", value: "#a9a9a9" },
        { name: "Vert", value: "#145c38" },
        { name: "Doré", value: "#c9a96e" },
        { name: "Orange", value: "#ff6600" }
    ];

    const options = panel.querySelector(".color-options");
    const status = panel.querySelector(".color-status");

    let selectedMaterial = null;
    let startPoint = null;

    const originalColors = new Map();

    // Sélection de la carrosserie

    viewer.addEventListener("pointerdown", event => {
        startPoint = {
            x: event.clientX,
            y: event.clientY
        };
    });

    viewer.addEventListener("pointerup", event => {

        if (!viewer.model || !startPoint) return;

        const distance = Math.hypot(
            event.clientX - startPoint.x,
            event.clientY - startPoint.y
        );

        startPoint = null;

        if (distance > 6) return;

        selectedMaterial = viewer.materialFromPoint(
            event.clientX,
            event.clientY
        );

        if (selectedMaterial) {

            viewer.autoRotate = false;

            status.textContent =
                "Matériau sélectionné. Choisissez une couleur.";
        }
    });

    // Création des boutons de couleur

    colors.forEach(color => {

        const button = document.createElement("button");

        button.className = "color-btn";
        button.style.background = color.value;
        button.title = color.name;

        button.setAttribute("aria-label", color.name);

        button.addEventListener("click", () => {

            if (!selectedMaterial) {
                status.textContent =
                    "Cliquez d'abord sur la carrosserie.";
                return;
            }

            const material =
                selectedMaterial.pbrMetallicRoughness;

            if (!originalColors.has(material)) {
                originalColors.set(
                    material,
                    [...material.baseColorFactor]
                );
            }

            material.setBaseColorFactor(color.value);

            options.querySelectorAll(".color-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            button.classList.add("active");

            status.textContent =
                "Couleur appliquée : " + color.name;
        });

        options.appendChild(button);
    });

    // Restaurer la couleur d'origine

    panel.querySelector(".reset-color")
        .addEventListener("click", () => {

            originalColors.forEach((color, material) => {
                material.setBaseColorFactor(color);
            });

            options.querySelectorAll(".color-btn")
                .forEach(btn =>
                    btn.classList.remove("active")
                );

            status.textContent =
                "Couleurs d'origine restaurées.";
        });

    viewer.addEventListener("error", () => {
        panel.hidden = true;
    });
}// SHOWROOM PLEIN ÉCRAN

function setupFullscreen(viewer) {

    modal.classList.remove("showroom-fullscreen");

    const button = document.createElement("button");

    button.className = "fullscreen-btn";
    button.textContent = "⛶ Plein écran";
    button.setAttribute("aria-pressed", "false");

    viewer.before(button);

    button.addEventListener("click", () => {

        const expanded = modal.classList.toggle(
            "showroom-fullscreen"
        );

        button.textContent = expanded
            ? "⛶ Quitter le plein écran"
            : "⛶ Plein écran";

        button.setAttribute("aria-pressed", String(expanded));

    });

    viewer.addEventListener("error", () => {
        button.hidden = true;
        modal.classList.remove("showroom-fullscreen");
    });
}
// ====================================
// COMPARATEUR AUTOMOBILE
// ====================================

const compareCar1 = document.getElementById("compareCar1");
const compareCar2 = document.getElementById("compareCar2");

const comparisonResult =
    document.getElementById("comparisonResult");

// AJOUT DES 12 VOITURES AUX LISTES

cars.forEach(car => {

    const option = `
        <option value="${car.id}">
            ${car.brand} ${car.name}
        </option>
    `;

    compareCar1.innerHTML += option;
    compareCar2.innerHTML += option;

});

// VOITURES SELECTIONNEES PAR DEFAUT

compareCar1.value = "1";
compareCar2.value = "3";

// AFFICHAGE DU COMPARATEUR

function compareVehicles() {

    const car1 = cars.find(
        car => car.id === Number(compareCar1.value)
    );

    const car2 = cars.find(
        car => car.id === Number(compareCar2.value)
    );

    if (!car1 || !car2) return;

    comparisonResult.innerHTML = `

        <div class="comparison-cars">

            <article class="compare-card">

                <img src="${car1.image}"
                     alt="${car1.brand} ${car1.name}">

                <h3>${car1.brand} ${car1.name}</h3>

            </article>

            <article class="compare-card">

                <img src="${car2.image}"
                     alt="${car2.brand} ${car2.name}">

                <h3>${car2.brand} ${car2.name}</h3>

            </article>

        </div>

        <table class="comparison-table">

            <thead>
                <tr>
                    <th>Caractéristiques</th>
                    <th>${car1.name}</th>
                    <th>${car2.name}</th>
                </tr>
            </thead>

            <tbody>

                <tr>
                    <td>Prix</td>
                    <td>${formatPrice(car1.price)}</td>
                    <td>${formatPrice(car2.price)}</td>
                </tr>

                <tr>
                    <td>Puissance</td>
                    <td>${car1.power} ch</td>
                    <td>${car2.power} ch</td>
                </tr>

                <tr>
                    <td>Motorisation</td>
                    <td>${car1.engine}</td>
                    <td>${car2.engine}</td>
                </tr>

                <tr>
                    <td>Année</td>
                    <td>${car1.year}</td>
                    <td>${car2.year}</td>
                </tr>

            </tbody>

        </table>
    `;
}

// ACTUALISATION AUTOMATIQUE

compareCar1.addEventListener("change", compareVehicles);
compareCar2.addEventListener("change", compareVehicles);

// LANCEMENT

compareVehicles();


