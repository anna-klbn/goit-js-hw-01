const credits = 23580;
const pricePerDroid = 3000;
let message;

let result = prompt("Яку кількість хочете придбати?");

if (result === null) {
    message = "Скасовано користувачем!";
} else if (credits > result) {
    let totalPrice = credits - result;
    
    message = `Ви купили ${result} дроїдів, на рахунку залишилося ${totalPrice} кредитів.`;
} else {
    message = "Недостатньо коштів на рахунку!";
}
alert(message);