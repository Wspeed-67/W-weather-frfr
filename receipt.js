// receipt.js
document.addEventListener("DOMContentLoaded", () => {
    const data = JSON.parse(sessionStorage.getItem("checkoutData"));
    const container = document.getElementById("receipt-data");

    if (data) {
        container.innerHTML = `
            <div class="receipt-field"><span class="label">Name:</span> ${data.firstName} ${data.lastName}</div>
            <div class="receipt-field"><span class="label">Email:</span> ${data.email}</div>
            <div class="receipt-field"><span class="label">Country:</span> ${data.country}</div>
            <div class="receipt-field"><span class="label">Postal Code:</span> ${data.postalCode}</div>
            <div class="receipt-field"><span class="label">Address:</span> ${data.address}</div>
            <!-- Correct the key from cardNumber to creditCardNumber -->
            <div class="receipt-field"><span class="label">Card Number:</span> **** **** **** ${data.creditCardNumber.slice(-4)}</div>
            <div class="receipt-field"><span class="label">Expiry Date:</span> ${data.expiryDate}</div>
        `;
    } else {
        container.innerHTML = "<p>Error</p>";
    }
});