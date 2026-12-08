
const API_URL = "/api/medicines";

let cartCount = 0;


// =========================
// PRODUCT IMAGE MAPPING
// =========================

const productImages = {
    "Paracetamol":
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600",

    "Vitamin C":
        "https://images.unsplash.com/photo-1550572017-edd951b55104?w=600",

    "First Aid Kit":
        "https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600",

    "Digital Thermometer":
        "https://images.unsplash.com/photo-1583947581924-a6d6f9a1e3f5?w=600",

    "Hand Sanitizer":
        "https://images.unsplash.com/photo-1584744982491-665216d95f8b?w=600",

    "Face Masks":
        "https://images.unsplash.com/photo-1584634731339-252c581abfc5?w=600"
};


// =========================
// LOAD ALL MEDICINES
// =========================

async function loadMedicines() {

    const medicineList =
        document.getElementById("medicineList");

    const loadingMessage =
        document.getElementById("loadingMessage");

    const errorMessage =
        document.getElementById("errorMessage");

    loadingMessage.classList.remove("d-none");
    errorMessage.classList.add("d-none");

    medicineList.innerHTML = "";

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const medicines = await response.json();

        displayMedicines(medicines);

    } catch (error) {

        errorMessage.textContent =
            "Unable to connect to the server. Please try again.";

        errorMessage.classList.remove("d-none");

    } finally {

        loadingMessage.classList.add("d-none");
    }
}


// =========================
// DISPLAY MEDICINE CARDS
// =========================

function displayMedicines(medicines) {

    const medicineList =
        document.getElementById("medicineList");

    medicineList.innerHTML = "";

    if (medicines.length === 0) {

        medicineList.innerHTML = `
            <div class="col-12 text-center">
                <h5>No products found.</h5>
            </div>
        `;

        return;
    }

    medicines.forEach(medicine => {

        const column = document.createElement("div");
        column.className = "col-md-4 col-sm-6";

        const card = document.createElement("div");
        card.className = "medicine-card";

        // Product Image
        const image = document.createElement("img");

        image.className = "product-image";
        image.src = productImages[medicine.name] ||
            "https://placehold.co/600x400/e8f5ee/087f5b?text=Healthcare+Product";

        image.alt = medicine.name;

        // Fallback image
        image.onerror = function () {

            this.onerror = null;

            this.src =
                "https://placehold.co/600x400/e8f5ee/087f5b?text=" +
                encodeURIComponent(medicine.name);
        };

        // Product Name
        const name = document.createElement("h5");
        name.textContent = medicine.name;

        // Description
        const description = document.createElement("p");
        description.textContent = medicine.description;

        // Category
        const category = document.createElement("p");

        category.className = "product-category";

        category.textContent =
            "Category: " + medicine.category;

        // Price
        const price = document.createElement("p");

        price.className = "product-price";

        price.textContent =
            "₹" + Number(medicine.price).toFixed(2);

        // Add to Cart Button
        const button = document.createElement("button");

        button.className = "btn btn-success w-100";

        button.textContent = "Add to Cart";

        button.addEventListener("click", addToCart);

        // Append elements
        card.append(
            image,
            name,
            description,
            category,
            price,
            button
        );

        column.appendChild(card);

        medicineList.appendChild(column);

    });
}


// =========================
// SEARCH MEDICINES
// =========================

async function searchMedicines() {

    const searchInput =
        document.getElementById("searchInput").value.trim();

    const medicineList =
        document.getElementById("medicineList");

    const loadingMessage =
        document.getElementById("loadingMessage");

    const errorMessage =
        document.getElementById("errorMessage");

    if (searchInput === "") {

        loadMedicines();

        return;
    }

    loadingMessage.classList.remove("d-none");
    errorMessage.classList.add("d-none");

    medicineList.innerHTML = "";

    try {

        const response = await fetch(
            API_URL + "/search?q=" +
            encodeURIComponent(searchInput)
        );

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const medicines = await response.json();

        displayMedicines(medicines);

    } catch (error) {

        errorMessage.textContent =
            "Unable to search products. Please try again.";

        errorMessage.classList.remove("d-none");

    } finally {

        loadingMessage.classList.add("d-none");
    }
}


// =========================
// ADD TO CART
// =========================

function addToCart() {

    cartCount++;

    document.getElementById("cartCount").textContent =
        cartCount;
}


// =========================
// SEARCH USING ENTER KEY
// =========================

document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            searchMedicines();
        }
    });


// =========================
// LOAD PRODUCTS ON PAGE OPEN
// =========================

document.addEventListener(
    "DOMContentLoaded",
    loadMedicines
);
