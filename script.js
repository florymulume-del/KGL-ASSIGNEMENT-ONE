function submitForm() {
  const itemName = document.getElementById("itemName").value
  const quantity = document.getElementById("quantity").value
  const price = document.getElementById("price").value

  if (itemName == "") {
    alert("Item name required)
  }

  const totalCost = quantity * price

  if (quantity < 0) {
    alert("Quantity cannot be negative")
  }

  document.getElementById("result").innerHTML =
    "Total cost is " + totalCost
}

// 2.FIXED VERSION :after fixing errors
function submitForm() {
  try {
    // FIX 1 (SYNTAX): Added missing semicolons
    const itemName = document.getElementById('itemName').value;
    const quantity = Number(document.getElementById('quantity').value);
    const price = Number(document.getElementById('price').value);

    // FIX 2 (LOGICAL): Use strict comparison and trim input
    if (itemName.trim() === '') {
      alert('Item name is required');
      return; // stop execution if invalid
    }

    // FIX 3 (LOGICAL): Quantity must be greater than 0
    if (quantity <= 0 || isNaN(quantity)) {
      alert('Quantity must be a positive number');
      return;
    }

    // FIX 4 (RUNTIME): Prevent NaN calculation
    if (price <= 0 || isNaN(price)) {
      alert('Price must be a valid number');
      return;
    }

    // FIX 5 (SYNTAX): Ensure calculation happens after validation
    const totalCost = quantity * price;

    // FIX 6 (RUNTIME): Check DOM element exists before using it
    const resultDiv = document.getElementById('result');
    if (!resultDiv) {
      throw new Error('Result container not found');
    }
// add missing single quotes
    resultDiv.innerHTML = `Total cost is: ${totalCost}`;
  } catch (error) {
    // FIX 7 (ERROR HANDLING): Catch unexpected runtime errors
    console.error(error);
    alert('Something went wrong. Please try again.');
  }
}
