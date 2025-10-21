const container = document.getElementById("container");
const modal = document.getElementById("modal");
const form = document.getElementById("form");
const buttonAdd = document.getElementById("btn-add");
const buttonCancel = document.getElementById("btn-cancel");

function loadEmojis() {
    return fetch("http://localhost:3000/api/emoticon")
        .then((res) => res.json())
        .then((result) => result);
}

function createButton(item) {
    const button = document.createElement("button");
    button.textContent = item.emoji;
    button.className = "btn-emoticon";
    button.id = item.documentId;

    // display in html
    container.appendChild(button);

    button.addEventListener("click", () => {
        alert(`Hi, I am ${item.name}. \n ${item.bio}`);
    });
}

function reloadEmoji() {
    loadEmojis().then((data) => {
        data.forEach((item) => {
            createButton(item);
        });
    });
}

reloadEmoji();

function addNewEmoji(data) {
    const options = {
        method: "POST",
         headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    }

    return fetch("http://localhost:3000/api/emoticon", options)
        .then((res) => res.json())
        .then((result) => console.log('result', result));
} 

function submitEmoji() {
    // Ambil semua value dari form
    const name = document.getElementById("name").value.trim();
    const emoji = document.getElementById("emoji").value.trim();
    const bio = document.getElementById("bio").value.trim();

    // Buat data JSON untuk dikirim
    const data = { name, emoji, bio };
    console.log('data', data)
    addNewEmoji(data)
}

buttonAdd.addEventListener("click", () => {
    modal.style.display = "block"
})

buttonCancel.addEventListener("click", () => {
    modal.style.display = "none"
})
form.addEventListener("submit", async (e) => {
    e.preventDefault()
    submitEmoji()
    reloadEmoji()
    form.reset();
})
