const params = new URLSearchParams(window.location.search);

const orderID = params.get("orderID");
const total = params.get("total");

if (orderID) {
  document.getElementById("orderNumber").textContent = orderID;
}

if (total) {
  document.getElementById("orderAmount").textContent =
    "€" + Number(total).toFixed(2);
}
