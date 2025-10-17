const products = [
  { name: "Studio F", price: "$85.000", image: "1.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "2.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "3.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Studio F", price: "$85.000", image: "4.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "5.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Studio F", price: "$85.000", image: "6.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "7.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "8.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "9.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "10.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "11.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "12.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "13.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Chevignon", price: "$85.000", image: "14.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Chevignon", price: "$85.000", image: "15.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "No name", price: "$85.000", image: "16.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "No name", price: "$85.000", image: "17.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "EKOX", price: "$85.000", image: "18.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "EKOX", price: "$85.000", image: "19.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "No name", price: "$85.000", image: "20.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "EKOX", price: "$85.000", image: "21.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "EKOX", price: "$85.000", image: "22.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "EKOX", price: "$85.000", image: "23.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "24.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "25.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "26.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "27.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "28.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "29.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$85.000", image: "30.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Sheryl", price: "$85.000", image: "31.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "32.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "33.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "34.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "35.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Chevignon", price: "$85.000", image: "36.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "37.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "38.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Americanino", price: "$85.000", image: "39.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Chevignon", price: "$85.000", image: "40.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "SHEKINAH", price: "$85.000", image: "41.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$90.000", image: "42.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Calvin Klein", price: "$90.000", image: "43.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Levi´s", price: "$90.000", image: "44.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Americanino", price: "$90.000", image: "45.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Chevignon", price: "$90.000", image: "46.jpeg", sizes: ["6","8","10","12","14","16"] },
{ name: "Americanino", price: "$90.000", image: "47.jpeg", sizes: ["6","8","10","12","14","16"] },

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
