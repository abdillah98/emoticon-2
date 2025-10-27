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
    return fetch("http://localhost:3000/api/emoticon")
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

/* ==============================
   Reload Emoji List
   ============================== */

// Load all emojis from API and show them on the page
function reloadEmoji() {
    loadEmojis().then((data) => {
        data.forEach((item) => {
            createButton(item);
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

    return fetch("http://localhost:3000/api/emoticon", options)
        .then((res) => res.json())
        .then((result) => console.log("result", result));
}

/* ==============================
   Form Submission
   ============================== */

// Get form values and send them to addNewEmoji()
function submitEmoji() {
    const name = document.getElementById("name").value.trim();
    const emoji = document.getElementById("emoji").value.trim();
    const bio = document.getElementById("bio").value.trim();

    // Prepare data as JSON
    const data = { name, emoji, bio };
    console.log("data", data);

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

    alert("Add new emoji successful!");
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
