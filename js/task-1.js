const { password, ADMIN_PASSWORD } = require("./task-3");

const name = "Генератор захисного поля";
let price = 1000;

console.log(`Обрано ${name}, ціна за штуку ${price} кредитів.`);

price = 2000;

console.log(`Обрано ${name}, ціна за штуку ${price} кредитів.`);
if (password === ADMIN_PASSWORD) {
    message = "Ласкаво просимо!";
} else {
    message = "Доступ заборонений, невірний пароль!";
}
