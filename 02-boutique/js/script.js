
// ==================================
// ÉLITE. - CATALOGUE ET PANIER
// ==================================

// NOS PRODUITS


const products = [
    {
        id: 1,
        name: "White Signature",
        category: "Sneakers",
        price: 139.99,
        image: "https://images.unsplash.com/photo-1700178310305-0e05d7930f9f?w=700",
        isNew: true
    },
    {
        id: 2,
        name: "Black Prestige",
        category: "Premium",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1550399865-ec7d23b18e8e?w=700",
        isNew: true
    },
    {
        id: 3,
        name: "Beige Edition",
        category: "Lifestyle",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1725271741251-195171f298e1?w=700",
        isNew: false
    },
    {
        id: 4,
        name: "Brown Collection",
        category: "Premium",
        price: 169.99,
        image: "https://images.unsplash.com/photo-1575557503792-10dcabc70237?w=700",
        isNew: true
    },
    {
        id: 5,
        name: "Pure Luxury",
        category: "Sneakers",
        price: 179.99,
        image: "https://images.unsplash.com/photo-1700407592504-f4de855d559a?w=700",
        isNew: false
    },
    {
        id: 6,
        name: "Urban Premium",
        category: "Lifestyle",
        price: 149.99,
        image: "https://images.unsplash.com/photo-1725271741207-b727541e983e?w=700",
        isNew: false
    },
    {
        id: 7,
        name: "Golden Touch",
        category: "Premium",
        price: 189.99,
        image: "https://images.unsplash.com/photo-1774200449073-14837773dcf2?w=700",
        isNew: true
    },
    {
        id: 8,
        name: "Midnight Edition",
        category: "Streetwear",
        price: 169.99,
        image: "https://images.unsplash.com/photo-1718802319172-76d6ce3ba4d1?w=700",
        isNew: false
    },
    {
        id: 9,
        name: "Cream Exclusive",
        category: "Lifestyle",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1700178310305-0e05d7930f9f?w=700&sat=-40",
        isNew: true
    },
    {
        id: 10,
        name: "Royal Street",
        category: "Streetwear",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1778361994926-2bbfe1d553dd?w=700",
        isNew: true
    }
];



// PANIER
let cart = [];

// FILTRES
let searchTerm = "";
let selectedCategory = "all";
let selectedPrice = "all";
let newOnly = false;

// AFFICHER LES PRODUITS

function displayProducts() {
    const productList = document.getElementById("productList");

    const filteredProducts = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        let matchesPrice = true;

        if (selectedPrice === "under100") {
            matchesPrice = product.price < 100;
        } else if (selectedPrice === "100to130") {
            matchesPrice = product.price >= 100 && product.price <= 130;
        } else if (selectedPrice === "over130") {
            matchesPrice = product.price > 130;
        }

        const matchesNew = !newOnly || product.isNew;

        return matchesSearch && matchesCategory &&
            matchesPrice && matchesNew;
    });

    productList.innerHTML = "";

    if (filteredProducts.length === 0) {
        productList.innerHTML =
            "<p class='no-results'>Aucun produit trouvé.</p>";
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            ${product.isNew ? '<span class="new-badge">NOUVEAUTÉ</span>' : ""}

            <img class="product-image"
                src="${product.image}"
                alt="${product.name}"
                loading="lazy">

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>

                <span class="product-price">
                    ${product.price.toFixed(2).replace(".", ",")} €
                </span>

                <button class="add-button"
                    data-product-id="${product.id}">
                    AJOUTER AU PANIER
                </button>
            </div>
        `;

        card.dataset.detailId = product.id;
        card.style.cursor = "pointer";

        productList.appendChild(card);
    });
}


// RECHERCHE
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    displayProducts();
});

// FILTRE CATÉGORIE
document.getElementById("categoryFilter").addEventListener("change", event => {
    selectedCategory = event.target.value;
    displayProducts();
});

// FILTRE PRIX
document.getElementById("priceFilter").addEventListener("change", event => {
    selectedPrice = event.target.value;
    displayProducts();
});

// FILTRE NOUVEAUTÉS
document.getElementById("newFilter").addEventListener("change", event => {
    newOnly = event.target.checked;
    displayProducts();
});

// PANIER : AJOUTER
function addToCart(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// PANIER : RETIRER
function removeFromCart(id) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// ACTUALISER LE PANIER
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(product => {
        total += product.price * product.quantity;
        count += product.quantity;

        const item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <strong>${product.name}</strong>
                <p>${product.quantity} × ${product.price.toFixed(2)} €</p>
            </div>

            <button data-remove-id="${product.id}">
                Retirer
            </button>
        `;

        cartItems.appendChild(item);
    });

    cartCount.textContent = count;
    cartTotal.textContent = total.toFixed(2).replace(".", ",") + " €";
}

// OUVRIR ET FERMER LE PANIER
const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

cartButton.addEventListener("click", () => {
    cartOverlay.classList.add("active");
});

closeCart.addEventListener("click", () => {
    cartOverlay.classList.remove("active");
});

cartOverlay.addEventListener("click", event => {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("active");
    }
});

// BOUTONS DES PRODUITS
document.getElementById("productList").addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");
    if (!button) return;

    addToCart(Number(button.dataset.productId));
});

// BOUTONS DU PANIER
document.getElementById("cartItems").addEventListener("click", event => {
    const button = event.target.closest("[data-remove-id]");
    if (!button) return;

    removeFromCart(Number(button.dataset.removeId));
});

// COMMANDE DE DÉMONSTRATION
document.getElementById("checkoutButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Ton panier est vide !");
        return;
    }

    alert("Commande de démonstration ! Aucun paiement réel ne sera effectué.");
});

// INITIALISATION
displayProducts();
updateCart();

// ==================================
// FICHES PRODUITS
// ==================================

const productModal = document.getElementById("productModal");
const closeProductModal = document.getElementById("closeProductModal");

let selectedProduct = null;

function openProductDetails(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    selectedProduct = product;

    document.getElementById("detailImage").src = product.image;
    document.getElementById("detailName").textContent = product.name;
    document.getElementById("detailCategory").textContent = product.category;
    document.getElementById("detailPrice").textContent =
        product.price.toFixed(2).replace(".", ",") + " €";

    document.getElementById("detailSize").value = "";

    productModal.classList.add("active");
}

// OUVRIR UNE FICHE PRODUIT
document.getElementById("productList").addEventListener("click", event => {
    if (event.target.closest("[data-product-id]")) return;

    const card = event.target.closest("[data-detail-id]");

    if (!card) return;

    openProductDetails(Number(card.dataset.detailId));
});

// FERMER LA FICHE
closeProductModal.addEventListener("click", () => {
    productModal.classList.remove("active");
});

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        productModal.classList.remove("active");
    }
});

// AJOUTER DEPUIS LA FICHE
document.getElementById("detailAddButton").addEventListener("click", () => {
    if (!selectedProduct) return;

    const size = document.getElementById("detailSize").value;

    if (!size) {
        alert("Choisis une pointure avant de continuer !");
        return;
    }

    addToCart(selectedProduct.id);

    productModal.classList.remove("active");
});

console.log("ÉLITE. est prêt !");
