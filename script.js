let cart = [];

// DOM Targets
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalPriceElement = document.getElementById("cart-total-price");
const cartCountElement = document.getElementById("cart-count");
const checkoutButton = document.getElementById("checkout-btn");

// --- 1. Cart Management Core Functionality ---
addToCartButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    const menuItem = e.target.closest(".menu-item");
    const id = menuItem.getAttribute("data-id");
    const name = menuItem.getAttribute("data-name");
    const price = parseFloat(menuItem.getAttribute("data-price"));

    addItemToCart(id, name, price);
  });
});

function addItemToCart(id, name, price) {
  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }
  updateCartUI();
}

function updateCartUI() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="empty-msg">Your cart is empty hungry traveler!</p>';
    cartTotalPriceElement.textContent = "0.00";
    cartCountElement.textContent = "0";
    return;
  }

  let totalOrderPrice = 0;
  let totalItemsCount = 0;

  cart.forEach((item) => {
    totalOrderPrice += item.price * item.quantity;
    totalItemsCount += item.quantity;

    const row = document.createElement("div");
    row.classList.add("cart-item-row");
    row.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
        `;
    cartItemsContainer.appendChild(row);
  });

  cartTotalPriceElement.textContent = totalOrderPrice.toFixed(2);
  cartCountElement.textContent = totalItemsCount;
}

// --- 2. Live Dynamic Checkout Interaction ---
checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutButton.textContent = "Your Cart is Empty!";
    checkoutButton.style.background = "#e74c3c";

    setTimeout(() => {
      checkoutButton.textContent = "Checkout Now";
      checkoutButton.style.background = "var(--primary-dark)";
    }, 2000);
    return;
  }

  let finalTotal = 0;
  cart.forEach((item) => {
    finalTotal += item.price * item.quantity;
  });
  checkoutButton.innerHTML = `Thank you for your order! Total: $${finalTotal.toFixed(2)} 🎉`;
  checkoutButton.style.background = "var(--accent-gold)";
  checkoutButton.style.color = "var(--primary-dark)";
  checkoutButton.disabled = true;

  setTimeout(() => {
    cart = [];
    updateCartUI();
    checkoutButton.innerHTML = "Checkout Now";
    checkoutButton.style.background = "var(--primary-dark)";
    checkoutButton.style.color = "white";
    checkoutButton.disabled = false;
  }, 4000);
});
const navbar = document.getElementById("navbar");
const mobileMenuToggle = document.getElementById("mobile-menu");
const navLinks = document.getElementById("nav-links");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

mobileMenuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = mobileMenuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    icon.className = "fas fa-times";
  } else {
    icon.className = "fas fa-bars";
  }
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    mobileMenuToggle.querySelector("i").className = "fas fa-bars";
  });
});

const contactForm = document.getElementById("pizza-contact-form");
const formSuccessMessage = document.getElementById("form-success-msg");
const formSubmitButton = document.getElementById("form-submit-btn");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const clientName = document.getElementById("form-name").value;
  const clientEmail = document.getElementById("form-email").value;
  const clientMessage = document.getElementById("form-message").value;

  formSuccessMessage.innerHTML = `
        <h4 style="font-family: var(--font-heading); font-size: 1.6rem; color: var(--accent-gold); margin-bottom: 12px;">Thank You, ${clientName}!</h4>
        <p style="font-size: 0.95rem; margin-bottom: 8px; color: #333;"><strong>Status:</strong> Message sent successfully.</p>
        <p style="font-size: 0.95rem; margin-bottom: 12px; color: #333;"><strong>Confirmation Sent To:</strong> ${clientEmail}</p>
        <p style="font-size: 0.95rem; font-style: italic; color: var(--text-muted); padding: 10px; border-left: 2px solid var(--accent-gold); background: #fdfdfd;">
            "${clientMessage}"
        </p>
    `;

  formSuccessMessage.style.display = "block";
  formSubmitButton.style.display = "none";

  contactForm.reset();
});
