// =========================
// 🧾 Datos de productos
// =========================
const products = [
  { name: "Diesel hombre", price: "$120.000", image: "1.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "2.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "3.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Monastery", price: "$120.000", image: "4.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "5.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "6.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Amiri", price: "$120.000", image: "7.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$80.000", image: "9.jpeg", sizes: ["28", "30", "32", "34", "36"] },
  { name: "DSQUARED2", price: "$120.000", image: "10.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$80.000", image: "11.jpeg", sizes: ["28", "30", "32", "34", "36"] },
  { name: "Diesel hombre", price: "$80.000", image: "12.jpeg", sizes: ["28", "30", "32", "34", "36"] },
  { name: "Diesel hombre", price: "$80.000", image: "13.jpeg", sizes: ["28", "30", "32", "34", "36"] },
  { name: "Americanino", price: "$80.000", image: "14.jpeg", sizes: ["28", "30", "32", "34", "36"] },
  { name: "Diesel hombre", price: "$120.000", image: "15.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Versace", price: "$120.000", image: "16.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Levi´s", price: "$120.000", image: "17.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "18.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "19.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "20.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Monastery", price: "$120.000", image: "21.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "22.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Ralph Lauren", price: "$120.000", image: "23.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Ralph Lauren", price: "$120.000", image: "24.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Ralph Lauren", price: "$120.000", image: "25.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Monastery", price: "$120.000", image: "26.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "27.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "28.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "29.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "30.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "31.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "32.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "33.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "34.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Monastery", price: "$120.000", image: "40.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "41.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "42.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "43.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Tommy Hilfiger", price: "$120.000", image: "44.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Monastery", price: "$120.000", image: "46.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "48.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "49.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$120.000", image: "50.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$120.000", image: "51.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "ARMANI", price: "$120.000", image: "52.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Lacoste", price: "$120.000", image: "53.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Dril Tommy Hilfiger", price: "$60.000", image: "54.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Ralph Lauren", price: "$60.000", image: "55.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Tommy Hilfiger", price: "$60.000", image: "56.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Tommy Hilfiger", price: "$60.000", image: "57.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Lacoste", price: "$60.000", image: "58.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Ralph Lauren", price: "$60.000", image: "59.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Hugo Boss", price: "$60.000", image: "60.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Ralph Lauren", price: "$60.000", image: "61.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Dril Tommy Hilfiger", price: "$60.000", image: "62.jpeg", sizes: ["30", "32", "34", "36"] },
  { name: "Monastery", price: "$140.000", image: "63.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "64.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "65.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "66.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "67.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "68.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "69.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "70.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "71.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "72.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "73.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "DSQUARED2", price: "$140.000", image: "74.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "75.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "76.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "77.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "78.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "79.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "80.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Amiri", price: "$140.000", image: "81.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "82.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "83.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "84.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "85.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "86.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Hugo Boss", price: "$140.000", image: "87.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Tommy Hilfiger", price: "$140.000", image: "88.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "89.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "90.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] },
  { name: "Diesel hombre", price: "$140.000", image: "91.jpeg", sizes: ["30", "32", "34", "36", "38", "40"] }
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
