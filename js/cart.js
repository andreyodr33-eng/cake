// Получаем корзину из localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Сохраняем корзину
function saveCart() {
localStorage.setItem("cart", JSON.stringify(cart));
}

// Отображаем товары в корзине
function renderCart() {
const container = document.getElementById("cartItems");
const totalContainer = document.getElementById("cartTotal");

if (!container || !totalContainer) return;

if (cart.length === 0) {
container.innerHTML = "<p>Корзина пуста</p>";
totalContainer.innerHTML = "";
return;
}

let total = 0;

container.innerHTML = cart.map((item, index) => {
const sum = item.price * item.quantity;
total += sum;

return `
  <div class="product-card p-3 mb-3">
    <div class="product-name">${item.name}</div>

    <div class="d-flex justify-content-between align-items-center mt-2">
      <span>€${item.price.toFixed(2)}</span>

      <div class="cart-controls">
          <button class="quantity-btn"
               onclick="changeQuantity(${index}, -1)">−</button>

         <span class="quantity-value">${item.quantity}</span>

         <button class="quantity-btn"
               onclick="changeQuantity(${index}, 1)">+</button>

          <button class="remove-btn"
              onclick="removeItem(${index})">🗑</button>
       </div>
    </div>

    <div class="text-end mt-2">
      Сумма: €${sum.toFixed(2)}
    </div>
  </div>
`;
}).join("");

totalContainer.innerHTML =
`<h4>Итого: €${total.toFixed(2)}</h4>`;
}

// Изменение количества
function changeQuantity(index, change) {
cart[index].quantity += change;

if (cart[index].quantity < 1) {
cart.splice(index, 1);
}

saveCart();
renderCart();
}

// Удаление товара
function removeItem(index) {
cart.splice(index, 1);
saveCart();
renderCart();
}

// Первоначальное отображение
renderCart();
// Открытие формы оформления заказа
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutForm = document.getElementById("checkoutForm");

const cartActions = document.getElementById("cartActions");

if (checkoutBtn && checkoutForm) {
checkoutBtn.addEventListener("click", function() {
checkoutForm.style.display = "block";

if (cartActions) {
  cartActions.style.display = "none";
}
});
}
const deliveryType = document.getElementById("deliveryType");
const addressBlock = document.getElementById("addressBlock");

// Показываем адрес только при выборе Delivery
if (deliveryType && addressBlock) {
deliveryType.addEventListener("change", function() {
addressBlock.style.display =
this.value === "Delivery" ? "block" : "none";
});
}

// Отправка заказа
const sendOrderBtn = document.getElementById("sendOrderBtn");

if (sendOrderBtn) {
sendOrderBtn.addEventListener("click", async function() {

const customerName =
  document.getElementById("customerName").value.trim();

const phone =
  document.getElementById("customerPhone").value.trim();

const type =
  document.getElementById("deliveryType").value;

const paymentMethod =
  document.getElementById("paymentMethod").value;

const address =
  document.getElementById("customerAddress").value.trim();

if (!customerName || !phone) {
  alert("Заполните имя и телефон");
  return;
}

if (type === "Delivery" && !address) {
  alert("Введите адрес доставки");
  return;
}

if (cart.length === 0) {
  alert("Корзина пуста");
  return;
}

const order = {
  customerName: customerName,
  phone: phone,
  deliveryType: type,
  address: address,
  items: cart
};

const scriptURL =
  "https://script.google.com/macros/s/AKfycbwNVB7763HQtooeWUAqqRGFsP9ZN32tgA676n7zynNG7xtbSV_ySuA1jQLeNE8cxI0x/exec";

sendOrderBtn.disabled = true;
sendOrderBtn.textContent = "Отправка...";

try {
  const response = await fetch(scriptURL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(order)
  });

  const result = await response.json();

  console.log("Ответ Google Apps Script:", result);

  if (result.success) {

  if (paymentMethod === "now") {
    window.location.href =
      "payment.html?orderID=" + result.orderID +
      "&total=" +result.total;
    return;
  }

  alert("Заказ № " + result.orderID + " получен сервером.");

} else {

    alert("Сервер не подтвердил создание заказа.");
  }

} catch (error) {
  alert("Ошибка отправки. Попробуйте ещё раз.");
  console.error(error);

} finally {
  sendOrderBtn.disabled = false;
  sendOrderBtn.textContent = "Отправить заказ";
}
});
}
