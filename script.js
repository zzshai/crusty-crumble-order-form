const orderForm = document.getElementById("order-form");
const feedbackArea = document.getElementById("feedback-area");
const openOrderBtn = document.getElementById("open-order-btn");
const orderSection = document.getElementById("order-section");
const customerNameInput = document.getElementById("customer-name");

openOrderBtn.addEventListener("click", function () {
  orderSection.classList.add("highlight-form");
  orderSection.scrollIntoView({ behavior: "smooth", block: "start" });
  customerNameInput.focus();
});

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const customerName = customerNameInput.value.trim();
  const contactNumber = document.getElementById("contact-number").value.trim();
  const bakedItem = document.getElementById("baked-item").value;
  const quantityRaw = document.getElementById("order-quantity").value;
  const orderQuantity = Number(quantityRaw);
  const pickupDate = document.getElementById("pickup-date").value;

  if (!customerName || !contactNumber || !bakedItem || quantityRaw === "" || !pickupDate) {
    showFeedback(
      "error",
      "Incomplete Form",
      "Please fill out all required fields before submitting your order."
    );
    return;
  }

  if (!Number.isInteger(orderQuantity) || orderQuantity < 1 || orderQuantity > 12) {
    showFeedback(
      "error",
      "Invalid Quantity",
      "You can order between 1 and 12 items per request. Please adjust your quantity and try again."
    );
    return;
  }

  showConfirmation({
    customerName,
    contactNumber,
    bakedItem,
    orderQuantity,
    pickupDate
  });
});

function showFeedback(type, title, message) {
  feedbackArea.className = `feedback ${type}`;
  feedbackArea.innerHTML = `
    <h3>${escapeHtml(title)}</h3>
    <p>${escapeHtml(message)}</p>
  `;
}

function showConfirmation(data) {
  const unitLabel = data.orderQuantity === 1 ? "item" : "items";
  feedbackArea.className = "feedback success";
  feedbackArea.innerHTML = `
    <h3>Order Confirmed</h3>
    <p><strong>Customer:</strong> ${escapeHtml(data.customerName)}</p>
    <p><strong>Baked Good:</strong> ${escapeHtml(data.bakedItem)} (${data.orderQuantity} ${unitLabel})</p>
    <p><strong>Pickup Date:</strong> ${escapeHtml(data.pickupDate)} &bull; <strong>Contact:</strong> ${escapeHtml(data.contactNumber)}</p>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}