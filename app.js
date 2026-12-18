
// ==========================================
// LAS GALLES
// ==========================================

const PRODUCT = {
  name: "Galletitas navideñas",
  price: 125
};

const WHATSAPP_NUMBER = "59896230840";

// ==========================================
// INSTALACIÓN PWA
// ==========================================

const installScreen = document.getElementById("install-screen");

const iosContent = document.getElementById("ios-install-content");
const androidContent = document.getElementById("android-install-content");
const otherContent = document.getElementById("other-install-content");

const installButton = document.getElementById("install-button");
const androidHelp = document.getElementById("android-install-help");

const isIOS =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

const isAndroid = /Android/i.test(navigator.userAgent);

function isAppInstalled() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    navigator.standalone === true
  );
}

let deferredInstallPrompt = null;

function showInstallScreen() {
  if (isAppInstalled()) {
    installScreen.classList.remove("visible");
    return;
  }

  installScreen.classList.add("visible");

  iosContent.hidden = !isIOS;
  androidContent.hidden = !isAndroid;
  otherContent.hidden = isIOS || isAndroid;
}

if (isIOS || isAndroid) {
  showInstallScreen();
}

// Aviso nativo de Android
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    androidHelp.classList.add("show");
    return;
  }

  deferredInstallPrompt.prompt();

  const result = await deferredInstallPrompt.userChoice;

  if (result.outcome === "accepted") {
    installButton.textContent = "¡Instalando!";
  }

  deferredInstallPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installScreen.classList.remove("visible");
});

// ==========================================
// SERVICE WORKER
// ==========================================

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(error => console.error(error));
  });
}

// ==========================================
// CARRITO
// ==========================================

const quantityInput = document.getElementById("cantidad");
const minusButton = document.getElementById("qty-minus");
const plusButton = document.getElementById("qty-plus");
const addButton = document.getElementById("add-to-cart");

const cartElement = document.getElementById("carrito");
const totalElement = document.getElementById("total");
const navCount = document.getElementById("nav-count");

const nameInput = document.getElementById("nombre");
const whatsappButton = document.getElementById("whatsapp-button");
const formMessage = document.getElementById("form-message");

let cartQuantity = 0;

function formatPrice(price) {
  return "$" + price.toLocaleString("es-UY");
}

function getQuantity() {
  let quantity = parseInt(quantityInput.value, 10);

  if (isNaN(quantity)) quantity = 1;

  quantity = Math.max(1, Math.min(99, quantity));

  quantityInput.value = quantity;

  return quantity;
}

function updateCart() {
  const total = cartQuantity * PRODUCT.price;

  if (cartQuantity > 0) {
    cartElement.innerHTML = `
      <div class="cart-item">
        <div>
          <strong>${PRODUCT.name}</strong>
          <p>${cartQuantity} unidad(es)</p>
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
  navCount.textContent = cartQuantity;
}

minusButton.addEventListener("click", () => {
  quantityInput.value = Math.max(1, getQuantity() - 1);
});

plusButton.addEventListener("click", () => {
  quantityInput.value = Math.min(99, getQuantity() + 1);
});

quantityInput.addEventListener("change", getQuantity);

addButton.addEventListener("click", () => {
  cartQuantity += getQuantity();

  updateCart();

  const originalText = addButton.textContent;

  addButton.textContent = "¡Agregado! ✓";

  setTimeout(() => {
    addButton.textContent = originalText;
  }, 1300);
});

// ==========================================
// WHATSAPP
// ==========================================

whatsappButton.addEventListener("click", () => {
  const customerName = nameInput.value.trim();

  if (cartQuantity <= 0) {
    formMessage.textContent = "Primero agregá galletitas.";
    return;
  }

  if (!customerName) {
    formMessage.textContent = "Escribí tu nombre.";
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

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");

  formMessage.textContent = "¡Pedido preparado! Revisá WhatsApp.";
});

updateCart();
