let country = prompt("Введіть країну доставки:").toLowerCase();
let price;
let message;

switch (country.toLowerCase()) {
    case "китай":
        price = 100;
        message = `Доставка в Китай буде коштувати ${price} кредитів`;
        break;
    case "чилі":
        price = 250;
        message = `Доставка в Чилі буде коштувати ${price} кредитів`;
        break;
    case "австралія":
        price = 170;
        message = `Доставка в Австралію буде коштувати ${price} кредитів`;
        break;
    case "індія":
        price = 80;
        message = `Доставка в Індію буде коштувати ${price} кредитів`;
        break;
    case "ямайка":
        price = 120;
        message = `Доставка в Ямайку буде коштувати ${price} кредитів`;
        break;
    default:
        message = "У вашій країні доставка недоступна";
}
alert(message);