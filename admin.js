const ADMIN_PASSWORD = "12345";

function openAdmin() {

  const password = prompt("Введите пароль администратора");

  if (password === null) return;

  if (password === ADMIN_PASSWORD) {

    document.getElementById("adminMenu").hidden = false;

  } else {

    alert("Неверный пароль");

  }

}


