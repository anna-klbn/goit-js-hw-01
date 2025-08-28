const total = 20;
const ordered = 50;

let message;
if (total > ordered) {
    message = "Замовлення оформлено, з вами зв'яжеться менеджер"
} else {
    message = "На складі недостатньо товарів!"
}
console.log(message);