
// ==========================================
// LAS GALLES - JAVASCRIPT
// ==========================================

// DATOS DEL PRODUCTO
const PRODUCT = {
  name: "Galletitas navideñas",
  price: 125
};

// NÚMERO DE WHATSAPP
const WHATSAPP_NUMBER = "59896230840";

// ==========================================
// CONTROL DE INSTALACIÓN
// ==========================================

const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent);

const isInstalled =
  window.matchMedia("(display-mode: standalone)").matches ||
  navigator.standalone === true;

const installScreen = document.getElementById("install-screen");

if (isIOS && !isInstalled && installScreen) {
  installScreen.classList.add("visible");
}

// ==========================================
// ELEMENTOS HTML
// ==========================================

const quantityInput = document.getElementById("cantidad");
const minusButton = document.getElementById("qty-minus");
const plusButton = document.getElementById("qty-plus");
const addButton = document.getElementById("add-to-cart");

const cartElement = document.getElementById("carrito");
const totalElement = document.getElementById("total");
const navCountElement = document.getElementById("nav-count");

const nameInput = document.getElementById("nombre");
const whatsappButton = document.getElementById("whatsapp-button");
const formMessage = document.getElementById("form-message");

// ==========================================
// CARRITO
// ==========================================

let cartQuantity = 0;

// Formatear precios
function formatPrice(price) {
  return "$" + price.toLocaleString("es-UY");
}

// Obtener cantidad válida
function getQuantity() {
  let quantity = parseInt(quantityInput.value, 10);

  if (isNaN(quantity) || quantity < 1) {
    quantity = 1;
  }

  if (quantity > 99) {
    quantity = 99;
  }

  quantityInput.value = quantity;

  return quantity;
}

// Actualizar carrito
function updateCart() {
  const total = cartQuantity * PRODUCT.price;

  if (cartQuantity > 0) {
    cartElement.innerHTML = `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${PRODUCT.name}</strong>
          <span>${cartQuantity} unidad(es)</span>
        </div>

        <strong>${formatPrice(total)}</strong>
      </div>
    `;
  } else {
    cartElement.innerHTML = `
      <p class="empty-cart">
        Todavía no agregaste galletitas.
      </p>
    `;
  }

  totalElement.textContent = formatPrice(total);
  navCountElement.textContent = cartQuantity;
}

// ==========================================
// BOTONES DE CANTIDAD
// ==========================================

minusButton.addEventListener("click", () => {
  let quantity = getQuantity();

  if (quantity > 1) {
    quantity--;
  }

  quantityInput.value = quantity;
});

plusButton.addEventListener("click", () => {
  let quantity = getQuantity();

  if (quantity < 99) {
    quantity++;
  }

  quantityInput.value = quantity;
});

quantityInput.addEventListener("change", getQuantity);

// ==========================================
// AGREGAR AL CARRITO
// ==========================================

addButton.addEventListener("click", () => {
  const quantity = getQuantity();

  cartQuantity += quantity;

  updateCart();

  const originalText = addButton.innerHTML;

  addButton.innerHTML = "¡Agregado! ✓";

  setTimeout(() => {
    addButton.innerHTML = originalText;
  }, 1300);
});

// ==========================================
// ENVIAR PEDIDO POR WHATSAPP
// ==========================================

whatsappButton.addEventListener("click", () => {
  const customerName = nameInput.value.trim();

  if (cartQuantity <= 0) {
    formMessage.textContent = "Primero agregá unas galletitas al pedido.";
    return;
  }

  if (!customerName) {
    formMessage.textContent = "Escribí tu nombre antes de continuar.";
    nameInput.focus();
    return;
  }

  const total = cartQuantity * PRODUCT.price;

  const message = [
    "¡Hola, Las Galles! 🎄🍪",
    "",
    "Quiero realizar un pedido:",
    "",
    `Producto: ${PRODUCT.name}`,
    `Cantidad: ${cartQuantity}`,
    `Precio unitario: ${formatPrice(PRODUCT.price)}`,
    `TOTAL: ${formatPrice(total)} UYU`,
    "",
    `Nombre: ${customerName}`,
    "",
    "¡Muchas gracias!"
  ].join("\n");

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  formMessage.textContent = "¡Tu pedido está preparado! Revisá WhatsApp.";
});

// ==========================================
// INICIO
// ==========================================

updateCart();

