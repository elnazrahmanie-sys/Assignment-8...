document.addEventListener("DOMContentLoaded", function () {

  const plusButtons = document.querySelectorAll(".plus");
  const minusButtons = document.querySelectorAll(".minus");
  const checkoutBtn = document.getElementById("checkout-btn");

  // --------------------
  // UPDATE TOTAL
  // --------------------
  function updateTotal() {
    let total = 0;

    const rows = document.querySelectorAll("tbody tr");

    rows.forEach(function (row) {
      const quantityInput = row.querySelector(".quantity");
      const priceText = row.querySelector("td:nth-child(3)").textContent;

      const quantity = parseInt(quantityInput.value) || 1;
      const price = parseFloat(priceText.replace("$", ""));

      total += quantity * price;
    });

    document.getElementById("cart-total").textContent =
      "Total: $" + total;
  }

  // --------------------
  // PLUS BUTTONS
  // --------------------
  plusButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const input = this.parentElement.querySelector(".quantity");
      input.value = parseInt(input.value || 1) + 1;
      updateTotal();
    });
  });

  // --------------------
  // MINUS BUTTONS
  // --------------------
  minusButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const input = this.parentElement.querySelector(".quantity");
      let value = parseInt(input.value || 1);

      if (value > 1) {
        input.value = value - 1;
      }

      updateTotal();
    });
  });

  // --------------------
  // DELETE FUNCTION (FIXED)
  // --------------------
  window.removeRow = function (button) {
    const row = button.closest("tr");
    row.remove();
    updateTotal();
  };

  // --------------------
  // CHECKOUT BUTTON
  // --------------------
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      alert("Proceeding to checkout 💳");
    });
  }

  updateTotal();
});