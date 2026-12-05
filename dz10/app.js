
function task1() {
    let name = "Кирило";
    let age = 14;
    let height = 167;

    let result = `Мене звати ${name}, мені ${age} років, мій зріст ${height} см.`;

    console.log(result);
    showResult("result1", result);
}



function task2() {
    let city = "Чернівці";
    let number = 25;
    let isStudent = true;
    let emptyValue = null;
    let notDefined;

    let result = `
        Змінна city має тип: ${typeof city}<br>
        Змінна number має тип: ${typeof number}<br>
        Змінна isStudent має тип: ${typeof isStudent}<br>
        Змінна emptyValue має тип: ${typeof emptyValue}<br>
        Змінна notDefined має тип: ${typeof notDefined}
    `;

    console.log(typeof city);
    console.log(typeof number);
    console.log(typeof isStudent);
    console.log(typeof emptyValue);
    console.log(typeof notDefined);

    showResult("result2", result);
}



function task3() {
    let price = 79.99;
    let quantity = 4;

    let total = price * quantity;

    let result = `
        Загальна сума: ${total}<br>
        Ціла частина: ${Math.trunc(total)}<br>
        Сума з двома знаками після коми: ${total.toFixed(2)}
    `;

    console.log(`Загальна сума: ${total}`);
    console.log(`Ціла частина: ${Math.trunc(total)}`);
    console.log(`Сума: ${total.toFixed(2)}`);

    showResult("result3", result);
}



function task4() {
    let birthYear = 2012;
    let currentYear = 2026;

    let age = currentYear - birthYear;

    let result = `Вам ${age} років. Через 10 років вам буде ${age + 10}.`;

    console.log(result);
    showResult("result4", result);
}



function task5() {
    let totalSeconds = 10000;

    let hours = Math.trunc(totalSeconds / 3600);
    let minutes = Math.trunc((totalSeconds % 3600) / 60);
    let seconds = totalSeconds % 60;

    let result = `${totalSeconds} секунд це ${hours} год ${minutes} хв ${seconds} с.`;

    console.log(result);
    showResult("result5", result);
}


// ФУНКЦІЯ ВИВЕДЕННЯ РЕЗУЛЬТАТІВ
function showResult(id, text) {
    let element = document.getElementById(id);
    element.innerHTML = text;
    element.style.display = "block";
}