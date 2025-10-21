const credits = 23580;
const pricePerDroid = 3000;

let result = prompt("Введіть кількіть дроїдів, які хочете купити");
let message;
let totalPrice = pricePerDroid * result;

if (result === null) {
    message = "Скасовано користувачем!";
} else if (credits > result) {
    message = `Ви купили ${result} дроїдів, на рахунку залишилося ${credits - totalPrice} кредитів.`;
} else {
    message = "Недостатньо коштів на рахунку!";
};

alert(message);