/* ---------------- NEIGE ---------------- */

function createSnow() {
    const snowContainer = document.getElementById("snow-container");

    if (!snowContainer) return;

    for (let i = 0; i < 40; i++) {
        let snow = document.createElement("div");
        snow.classList.add("snowflake");
        snow.textContent = "❆";

        snow.style.left = Math.random() * 100 + "vw";
        snow.style.fontSize = Math.random() * 10 + 10 + "px";
        snow.style.animationDuration = Math.random() * 5 + 5 + "s";

        snowContainer.appendChild(snow);

        setTimeout(() => snow.remove(), 12000);
    }
}

setInterval(createSnow, 1000);
createSnow();

/* ---------------- PANIER GLOBAL ---------------- */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

document.querySelectorAll(".addCart").forEach(btn => {
    btn.addEventListener("click", () => {
        cart.push(btn.dataset.name);
        saveCart();
        alert(btn.dataset.name + " ajouté au panier !");
    });
});

if (document.getElementById("cart-list")) {
    const ul = document.getElementById("cart-list");

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item;
        ul.appendChild(li);
    });
}
