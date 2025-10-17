// =========================
// 🧾 Datos de productos
// =========================
const products = [
  { name: "Monastery", price: "$80.000", image: "1.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Burberry", price: "$80.000", image: "2.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Hugo Boss", price: "$80.000", image: "3.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Burberry", price: "$80.000", image: "4.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Diesel", price: "$80.000", image: "5.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "6.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "McLaren", price: "$80.000", image: "7.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "8.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "FENDI", price: "$80.000", image: "9.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Barrow", price: "$80.000", image: "10.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "IH NOM UR NIT", price: "$80.000", image: "11.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Salvatore Ferragamo", price: "$80.000", image: "12.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "13.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "14.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "15.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Burberry", price: "$80.000", image: "16.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Hugo Boss", price: "$80.000", image: "17.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Hugo Boss", price: "$80.000", image: "18.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Mercedes Benz", price: "$80.000", image: "19.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Lacoste", price: "$80.000", image: "20.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Casablanca", price: "$80.000", image: "21.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "22.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Adidas", price: "$80.000", image: "23.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "24.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Hugo Boss", price: "$80.000", image: "25.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "IH NOM UR NIT", price: "$80.000", image: "26.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "27.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Casablanca", price: "$80.000", image: "28.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "29.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Adidas", price: "$80.000", image: "30.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "A Bathing Ape", price: "$80.000", image: "31.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "32.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "33.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "34.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Chanel", price: "$80.000", image: "35.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "AMIRI", price: "$80.000", image: "36.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Ralph Lauren", price: "$80.000", image: "37.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "AMIRI", price: "$80.000", image: "38.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "A Bathing Ape", price: "$80.000", image: "39.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Armani", price: "$80.000", image: "40.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Psycho Bunny", price: "$80.000", image: "41.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "42.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Hugo Boss", price: "$80.000", image: "43.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Monastery", price: "$80.000", image: "44.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Armani", price: "$80.000", image: "45.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Tommy Hilfiger", price: "$80.000", image: "46.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Tommy Hilfiger", price: "$80.000", image: "47.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Armani", price: "$80.000", image: "48.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Armani", price: "$80.000", image: "49.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Champion", price: "$80.000", image: "50.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Calvin Klein", price: "$80.000", image: "51.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Ralph Lauren", price: "$80.000", image: "52.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Armani", price: "$80.000", image: "53.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Adidas", price: "$80.000", image: "54.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Champion", price: "$80.000", image: "55.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Barrow", price: "$80.000", image: "56.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Tommy Hilfiger", price: "$80.000", image: "57.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Louis Vuitton", price: "$80.000", image: "58.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Dolce & Gabbana", price: "$80.000", image: "59.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Off White", price: "$80.000", image: "60.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Karl Lagerfeld", price: "$80.000", image: "61.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Calvin Klein", price: "$80.000", image: "62.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Tommy Hilfiger", price: "$80.000", image: "63.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Louis Vuitton", price: "$80.000", image: "64.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hugo Boss", price: "$80.000", image: "65.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Lacoste", price: "$80.000", image: "66.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Adidas", price: "$80.000", image: "67.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Tommy Hilfiger", price: "$80.000", image: "68.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hugo Boss", price: "$80.000", image: "69.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Karl Lagerfeld", price: "$80.000", image: "70.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Off White", price: "$80.000", image: "71.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hollister", price: "$80.000", image: "72.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Lacoste", price: "$80.000", image: "73.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Armani", price: "$80.000", image: "74.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Gucci", price: "$80.000", image: "75.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hollister", price: "$80.000", image: "76.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Dolce & Gabbana", price: "$80.000", image: "77.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Versace", price: "$80.000", image: "78.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Ralph Lauren", price: "$80.000", image: "79.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Tommy Hilfiger", price: "$80.000", image: "80.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Louis Vuitton", price: "$80.000", image: "81.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Lacoste", price: "$80.000", image: "82.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hugo Boss", price: "$80.000", image: "83.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "AMIRI", price: "$80.000", image: "84.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Diesel", price: "$80.000", image: "85.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Diesel", price: "$80.000", image: "86.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Diesel", price: "$80.000", image: "87.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Diesel", price: "$80.000", image: "88.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Diesel", price: "$80.000", image: "89.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Karl Lagerfeld", price: "$80.000", image: "90.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Monastery", price: "$80.000", image: "91.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Dolce & Gabbana", price: "$80.000", image: "92.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hugo Boss", price: "$80.000", image: "93.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "COACH", price: "$80.000", image: "94.jpeg", sizes: ["M", "L", "XL", "2XL"] },
{ name: "Hugo Boss", price: "$80.000", image: "95.jpeg", sizes: ["M", "L", "XL", "2XL"] },
];

// =========================
// 🎨 Renderizado de productos
// =========================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = products.map(p => `
    <div class="card" 
         data-name="${p.name}" 
         data-price="${p.price}" 
         data-image="${p.image}" 
         data-sizes='${JSON.stringify(p.sizes)}'>
      <img src="img/${p.image}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">${p.price}</p>
        <p class="sizes">${p.sizes.join(", ")}</p>
        <button class="btn">Ver producto</button>
      </div>
    </div>
  `).join("");
}

// =========================
// 🎨 Renderizado de productos
// =========================
function renderProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = products.map(p => `
    <div class="card" 
         data-name="${p.name}" 
         data-price="${p.price}" 
         data-image="${p.image}" 
         data-sizes='${JSON.stringify(p.sizes)}'>
      <img src="img/${p.image}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="price">${p.price}</p>
        <p class="sizes">${p.sizes.join(", ")}</p>
        <button class="btn view-btn">Ver producto</button>
      </div>
    </div>
  `).join("");
}

// =========================
// 🪟 Funcionalidad del modal
// =========================
function openModal(product) {
  document.getElementById("modalImage").src = `img/${product.image}`;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent = product.price;

  const sizeSelect = document.getElementById("modalSize");
  sizeSelect.innerHTML = product.sizes.map(size => `<option>${size}</option>`).join("");

  document.getElementById("productModal").style.display = "flex";

  // Guardar el producto actual en el modal para usarlo luego
  document.getElementById("productModal").dataset.product = JSON.stringify(product);
}

function closeModal() {
  document.getElementById("productModal").style.display = "none";
}

// =========================
// ⚙️ Eventos
// =========================
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();

  document.getElementById("modalClose").addEventListener("click", closeModal);

  // Abrir modal al hacer clic en "Ver producto"
  document.addEventListener("click", e => {
    if (e.target.classList.contains("view-btn")) {
      const card = e.target.closest(".card");
      openModal({
        name: card.dataset.name,
        price: card.dataset.price,
        image: card.dataset.image,
        sizes: JSON.parse(card.dataset.sizes)
      });
    }
  });

  // Acción de comprar dentro del modal
  document.getElementById("buyBtn").addEventListener("click", () => {
    const modal = document.getElementById("productModal");
    const product = JSON.parse(modal.dataset.product);
    const size = document.getElementById("modalSize").value;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ ...product, size });
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(`${product.name} (${size}) añadido al carrito 🛒`);
    closeModal();
  });
});
// --- Mostrar formulario al dar clic en "Realizar compra"
document.addEventListener("DOMContentLoaded", () => {
  const startPurchase = document.getElementById("startPurchase");
  const purchaseForm = document.getElementById("purchaseForm");
  const sendOrder = document.getElementById("sendOrder");

  if (startPurchase && purchaseForm) {
    startPurchase.addEventListener("click", () => {
      startPurchase.style.display = "none";
      purchaseForm.style.display = "block";
    });
  }

  // --- Enviar pedido por WhatsApp
  if (sendOrder) {
    sendOrder.addEventListener("click", () => {
      const name = document.getElementById("customerName").value.trim();
      const city = document.getElementById("customerCity").value.trim();
      const product = document.getElementById("modalName").textContent;
      const size = document.getElementById("modalSize").value;
      const price = document.getElementById("modalPrice").textContent;

      if (!name || !city) {
        alert("Por favor, completa todos los campos.");
        return;
      }

      const message = `Hola, soy ${name} de ${city}. Quiero comprar: ${product} (${size}) - ${price}`;
      const whatsappURL = `https://wa.me/573202696656?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, "_blank");
    });
  }
});
// === Menú hamburguesa responsive ===
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");
  });
}

// Cerrar menú al hacer clic fuera
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) {
    mainNav.classList.remove("active");
  }
});



