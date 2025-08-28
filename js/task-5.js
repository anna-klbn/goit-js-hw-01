let country = prompt("Введіть назву країни");
let message;

switch (country.toLowerCase()) {
    case "китай":
        message = "Доставка в Китай буде коштувати 100 кредитів";
        break;
    case "чилі":
        message = "Доставка в Чилі буде коштувати 250 кредитів";
        break;
    case "австралія":
        message = "Доставка в Австралію буде коштувати 170 кредитів";
        break;
    case "індія":
        message = "Доставка в Індію буде коштувати 80 кредитів";
        break;
    case "ямайка":
        message = "Доставка в Ямайку буде коштувати 120 кредитів";
        break;
    default:
        alert("У вашій країні доставка недоступна");
}
alert(message);