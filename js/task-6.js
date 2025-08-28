let total = 0;
let input;


while (input !== null) {
        input = prompt("Введіть число");
        total += Number(input);
} alert(`Загальна сума чисел дорівнює  ${total}`);