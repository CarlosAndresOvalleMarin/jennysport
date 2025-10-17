// =========================
// 🧾 Datos de productos
// =========================
const products = [
  { name: "Fendi (Mujer)", price: "$170.000", image: "1.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Balenciaga (M)", price: "$170.000", image: "2.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Fila", price: "$170.000", image: "3.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Puma", price: "$170.000", image: "4.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Puma", price: "$170.000", image: "5.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Gucci", price: "$170.000", image: "6.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Versace", price: "$170.000", image: "7.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Louis Vuitton", price: "$170.000", image: "8.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Prada (M)", price: "$170.000", image: "9.jpeg", sizes: ["M", "L", "XL", "2XL"] },
  { name: "Lacoste", price: "$170.000", image: "10.jpeg", sizes: ["M", "L", "XL", "2XL"] }
  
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




