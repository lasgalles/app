
// =====================================
// LAS GALLES - JAVASCRIPT
// =====================================

// Producto único
const PRODUCT = {
  name: "Galletitas navideñas",
  price: 125
};

// WhatsApp de Las Galles
const WHATSAPP_NUMBER = "59896230840";

// Cantidad en el pedido
let cartQuantity = 0;

// Elementos HTML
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

// =====================================
// ACTUALIZAR CANTIDAD
// =====================================

minusButton.addEventListener("click", () => {
  let quantity = Number(quantityInput.value) || 1;

  if (quantity > 1) {
    quantityInput.value = quantity - 1;
  }
});

plusButton.addEventListener("click", () => {
  let quantity = Number(quantityInput.value) || 1;

  if (quantity < 99) {
    quantityInput.value = quantity + 1;
  }
});

// =====================================
// VALIDAR CANTIDAD
// =====================================

quantityInput.addEventListener("change", () => {
  let quantity = Number(quantityInput.value);

  if (!Number.isFinite(quantity)) quantity = 1;

  quantity = Math.floor(quantity);
  quantity = Math.max(1, Math.min(99, quantity));

  quantityInput.value = quantity;
});

// =====================================
// ACTUALIZAR PEDIDO
// =====================================

function updateCart() {
  const total = cartQuantity * PRODUCT.price;

  if (cartQuantity === 0) {
    cartElement.innerHTML = `
      <p class="empty-cart">
        Todavía no agregaste galletitas.
      </p>
    `;
  } else {
    cartElement.innerHTML = `
      <div class="cart-item">
        <div>
          <strong>${PRODUCT.name}</strong>
          <p>Cantidad: ${cartQuantity}</p>
        </div>

        <strong>$${total}</strong>
      </div>
    `;
  }

  totalElement.textContent = `$${total} UYU`;
  navCount.textContent = cartQuantity;
}

// =====================================
// AGREGAR AL PEDIDO
// =====================================

addButton.addEventListener("click", () => {
  const quantity = Number(quantityInput.value);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    formMessage.textContent = "Ingresá una cantidad válida.";
    return;
  }

  cartQuantity += quantity;

  updateCart();

  formMessage.textContent = "¡Galletitas agregadas al pedido! 🍪";

  // Volver a cantidad 1
  quantityInput.value = 1;
});

// =====================================
// ENVIAR PEDIDO POR WHATSAPP
// =====================================

whatsappButton.addEventListener("click", () => {
  const customerName = nameInput.value.trim();

  if (!customerName) {
    formMessage.textContent = "Escribí tu nombre antes de continuar.";
    nameInput.focus();
    return;
  }

  if (cartQuantity === 0) {
    formMessage.textContent = "Primero agregá las galletitas a tu pedido.";
    return;
  }

  const total = cartQuantity * PRODUCT.price;

  const message = `
¡Hola, Las Galles! 🎄🍪

Quiero hacer un pedido:

👤 Nombre: ${customerName}

🍪 Producto: ${PRODUCT.name}
🔢 Cantidad: ${cartQuantity}

💰 Total: $${total} UYU

¡Gracias!
  `.trim();

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

// =====================================
// INICIAR
// =====================================

updateCart();
