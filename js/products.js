// Резервные товары на случай ошибки загрузки

const backupProducts = [

  {

    id: 1,

    name: "Эклер ванильный",

    price: 3.50,

    category: "Пирожные",

    image: "images/eclair.jpg"

  },

  {

    id: 2,

    name: "Чизкейк",

    price: 4.50,

    category: "Пирожные",

    image: "images/cheesecake.jpg"

  },

  {

    id: 3,

    name: "Шоколадный торт",

    price: 28.00,

    category: "Торты",

    image: "images/cake.jpg"

  },

  {

    id: 4,

    name: "Капучино",

    price: 3.00,

    category: "Напитки",

    image: "images/coffee.jpg"

  }

];

// Рабочий массив товаров

let products = [...backupProducts];

let selectedCategory = "All";

// Адрес Google Sheets API

const SHEET_URL =

  "https://opensheet.elk.sh/1Nlaw6J0pV1VYlVtRkYyL8Byf_-tXwvD8G_lKti7jdsM/Products";

// Загрузка товаров из Google Sheets

async function loadProducts() {

  try {

    const response = await fetch(SHEET_URL);

    if (!response.ok) {

      throw new Error("Ошибка загрузки таблицы");

    }

    const data = await response.json();

    if (!Array.isArray(data) || data.length === 0) {

      throw new Error("Таблица не содержит товаров");

    }

    products = data.map(p => {

      const backup = backupProducts.find(

        item => String(item.id) === String(p.id)

      );

      return {

        id: p.id,

        name: p.name,

        price: Number(p.price),

        category: p.category,

        image: p.image || (backup ? backup.image : ""),
        description: p.Description || p.description ||  ""

      };

    });

    console.log("Товары загружены из Google Sheets");

  } catch (error) {

    console.log("Используем резервные товары:", error);

    products = [...backupProducts];

  }

  renderProducts();

}

// Отображение товаров

function renderProducts() {

const container = document.getElementById("productList");

const filtered = selectedCategory === "All"
? products
: products.filter(p => p.category === selectedCategory);

container.innerHTML = filtered.map(p => `

<div class="col-6 col-md-4 col-lg-3">

  <div class="product-card">

    <div class="card-zoom"
      onclick="this.classList.toggle('active')">

      <img class="dish-img"
        src="${p.image}"
        alt="${p.name}">

      ${p.description ? `
        <div class="product-description">
          ${p.description}
        </div>
      ` : ""}

    </div>

    <div class="product-info">

      <div class="product-name">${p.name}</div>
     <div class="product-bottom">
      <div class="product-price">
        €${p.price.toFixed(2)}
      </div>

      <button class="add-cart"
        onclick="addToCart('${p.id}')">
        🛒
      </button>
       </div>
    </div>

  </div>

</div>
`).join("");

}


          

// Переключение категорий

document.querySelectorAll(".filter-btn")

.forEach(button => {

  button.addEventListener("click", function() {

    selectedCategory = this.dataset.category;

    renderProducts();

  });

});

function showCartNotice() {

const notice = document.getElementById("cartNotice");

notice.classList.add("show");

setTimeout(() => {
    notice.classList.remove("show");
}, 1500);
}

// Добавление товара в корзину

function addToCart(id) {

const product = products.find(
p => String(p.id) === String(id)
);

if (!product) return;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const existingItem = cart.find(
item => String(item.id) === String(id)
);

if (existingItem) {

existingItem.quantity += 1;
} else {

cart.push({
  id: product.id,
  name: product.name,
  price: Number(product.price),
  quantity: 1
});
}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

showCartNotice();

}
//Запуск загрузки каталога
 loadProducts();

//Функция обновления счетчика
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

   const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const counter = document.getElementById("cartCount");

  if (counter) {
    counter.textContent = count;
  }
}
//Обновление счётчика
 updateCartCount();





