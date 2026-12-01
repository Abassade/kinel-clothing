// ==========================================================
// Kinel Clothing: WhatsApp order button
// ==========================================================

// ---------- Settings you may change ----------
const BRAND_NAME = "Kinel Clothing";
// "234" + your number without the first 0 (kept as TEXT, not a number)
const WHATSAPP_NUMBER = "2340000000000";
const CURRENCY = "N";
const GENERAL_BUTTON_TEXT = "Order on WhatsApp";
// ---------------------------------------------

const cards = document.querySelectorAll("article[data-name]");
let pickedCard = null;

// Create the button once, on every page
const orderButton = document.createElement("a"); //{className: "whatsapp-btn"}
orderButton.className = "whatsapp-btn";
orderButton.target = "_blank";
orderButton.rel = "noopener";
document.body.appendChild(orderButton);

function formatPrice(value) {
  const amount = Number(value);
  if (Number.isNaN(amount)) return "";
  return CURRENCY + amount.toLocaleString("en-US");
}

function getSizeSelect(card) {
  return card.querySelector("select.size");
}

function buildMessage() {
  if (!pickedCard) {
    return "Hello " + BRAND_NAME + ", I would like to place an order.";
  }

  const name = pickedCard.dataset.name;
  const price = formatPrice(pickedCard.dataset.price);
  const sizeSelect = getSizeSelect(pickedCard);

  let message = "Hello " + BRAND_NAME + ", I would like to order:\n";
  message += "Product: " + name + "\n";
  if (sizeSelect) {
    message += "Size: " + (sizeSelect.value || "not chosen yet") + "\n";
  }
  if (price) {
    message += "Price: " + price;
  }
  return message.trim();
}

function updateButton() {
  orderButton.textContent = pickedCard
    ? "Order: " + pickedCard.dataset.name
    : GENERAL_BUTTON_TEXT;
  orderButton.href =
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(buildMessage());
}

function pick(card) {
  if (pickedCard) pickedCard.classList.remove("picked");
  pickedCard = card;
  if (card) card.classList.add("picked");
  updateButton();
}

// Show each product's price as N28,000
cards.forEach(function (card) {
  const link = card.querySelector("a");
  const priceLabel = link ? link.previousElementSibling : null;
  const price = formatPrice(card.dataset.price);
  if (priceLabel && price) priceLabel.textContent = price;

  card.tabIndex = 0;

  card.addEventListener("click", function (event) {
    if (event.target.closest("a")) return; // let the Order link work normally
    if (event.target.closest("select")) {
      pick(card); // choosing a size always picks the card
      return;
    }
    pick(card === pickedCard ? null : card); // tap again to un-pick
  });

  card.addEventListener("keydown", function (event) {
    if (event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      pick(card === pickedCard ? null : card);
    }
  });

  const sizeSelect = getSizeSelect(card);
  if (sizeSelect) {
    sizeSelect.addEventListener("change", function () {
      pick(card);
    });
  }
});

updateButton();
