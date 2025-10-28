/* ==============================
   DOM Elements
   ============================== */

// Get elements from the HTML by their IDs
const container = document.getElementById("container");
const modal = document.getElementById("modal");
const form = document.getElementById("form");
const buttonAdd = document.getElementById("btn-add");
const buttonCancel = document.getElementById("btn-cancel");

/* ==============================
   Load Emoji Data from API
   ============================== */

// Fetch all emoticon data from the backend API
function loadEmojis() {
    return fetch("http://localhost:3000/api/products")
        .then((res) => res.json())
        .then((result) => result);
}

/* ==============================
   Create and Display Emoji Button
   ============================== */

// Create an emoji button dynamically and add it to the page
function createButton(item) {
    const button = document.createElement("button");
    button.textContent = item.emoji;           // Display the emoji character
    button.className = "btn-emoticon";         // Add CSS class
    button.id = item.id;                       // Set button ID

    // Add the button to the container in HTML
    container.appendChild(button);

    // Show alert message when emoji is clicked
    button.addEventListener("click", () => {
        alert(`Hi, I am ${item.name}. \n ${item.bio}`);
    });
}

function createProductCard(item) {
    const card = document.createElement("div");
    card.className = "product";         // Add CSS class
    card.id = item.id;                  // Set button ID

    // Create image html element for product image 
    const image = document.createElement('img');
    image.className = "product-image";
    image.src = item.image_url;
    image.alt = item.name
    
    // Create div html element for product name 
    const textName = document.createElement('div');
    textName.className = "product-text";
    textName.innerText = item.name;

    // Create div html element for product price 
    const textPrice = document.createElement('div');
    textPrice.className = "product-text";
    textPrice.innerText = 'Rp ' + item.price;
    
    // Create div html element for button add to cart 
    const buttonAdd = document.createElement('button');
    buttonAdd.className = "product-button";
    buttonAdd.textContent = "Add to Cart";

    
    // Add image, name, rating price and button to the card element
    card.appendChild(image);
    card.appendChild(textName);
    card.appendChild(textPrice);
    // card.appendChild(rating);
    card.appendChild(buttonAdd);

    // Add card to container element 
    container.appendChild(card);

    // Show alert message when button add to cart is clicked
    buttonAdd.addEventListener("click", () => {
        alert(`The product ${item.name}. \n Added to cart`);
    });
}

/* ==============================
   Reload Emoji List
   ============================== */

// Load all emojis from API and show them on the page
function reloadEmoji() {
    loadEmojis().then((data) => {
        container.innerHTML = "";
        data.forEach((item) => {
            // createButton(item);
            createProductCard(item)
        });
    });
}

// Call reload function when page is opened
reloadEmoji();

/* ==============================
   Add New Emoji to Database
   ============================== */

// Send new emoji data to backend API (POST request)
function addNewEmoji(data) {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    };

    return fetch("http://localhost:3000/api/products", options)
        .then((res) => res.json())
        .then((result) => console.log("result", result));
}

/* ==============================
   Form Submission
   ============================== */

// Get form values and send them to addNewEmoji()
function submitEmoji() {
    const name = document.getElementById("name").value.trim();
    const price = document.getElementById("price").value.trim();
    const image_url = document.getElementById("image_url").value.trim();

    // Prepare data as JSON
    const data = { name, price, image_url };
    addNewEmoji(data);
}

/* ==============================
   Button Actions
   ============================== */

// Open the modal form when "+" button is clicked
buttonAdd.addEventListener("click", () => {
    modal.style.display = "block";
});

// Close the modal when "Cancel" button is clicked
buttonCancel.addEventListener("click", () => {
    modal.style.display = "none";
});

/* ==============================
   Handle Form Submit
   ============================== */

form.addEventListener("submit", async (e) => {
    e.preventDefault();          // Prevent page reload
    submitEmoji();               // Send data to backend
    reloadEmoji();               // Refresh the emoji list
    form.reset();                // Clear form inputs

    console.log("Add new emoji successful!");
    modal.style.display = "none"; // Close modal
});

/* ==============================
   Service Worker (Optional)
   ============================== */

// Register service worker for PWA (Progressive Web App)
// Uncomment if service-worker.js exists
// if ("serviceWorker" in navigator) {
//   navigator.serviceWorker
//     .register("service-worker.js")
//     .then(() => console.log("✅ Service Worker Registered"))
//     .catch((err) => console.error("❌ Service Worker failed:", err));
// }
