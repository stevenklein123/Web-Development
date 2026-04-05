const addBtn = document.querySelector("#addB");
const minusBtn = document.querySelector("#minusB");
const divideBtn = document.querySelector("#divideB");
const timesBtn = document.querySelector("#timesB");
const result = document.querySelector(".result");
const inputOne = document.querySelector("#num1");
const inputTwo = document.querySelector("#num2");


function add() {
    let n1 = parseFloat(inputOne.value);
    let n2 = parseFloat(inputTwo.value);

    if (inputOne.value === "" || inputTwo.value === "" || isNaN(n1) || isNaN(n2)) {
        result.textContent = "Invalid input";
        return;
    }

    result.textContent = `Result: ${n1 + n2}`;
}

function minus() {
    let n1 = parseFloat(inputOne.value);
    let n2 = parseFloat(inputTwo.value);

    if (inputOne.value === "" || inputTwo.value === "" || isNaN(n1) || isNaN(n2)) {
        result.textContent = "Invalid input";
        return;
    }

    result.textContent = `Result: ${n1 - n2}`;
}

function divide() {
    let n1 = parseFloat(inputOne.value);
    let n2 = parseFloat(inputTwo.value);

    if (inputOne.value === "" || inputTwo.value === "" || isNaN(n1) || isNaN(n2)) {
        result.textContent = "Invalid input";
        return;
    }

    if (n2 === 0) {
        result.textContent = `Cannot divide by 0`;
        return;
    }

    result.textContent = `Result: ${n1 / n2}`;
}

function times() {
    let n1 = parseFloat(inputOne.value);
    let n2 = parseFloat(inputTwo.value);

    if (inputOne.value === "" || inputTwo.value === "" || isNaN(n1) || isNaN(n2)) {
        result.textContent = "Invalid input";
        return;
    }

    result.textContent = `Result: ${n1 * n2}`;
}

addBtn.addEventListener('click',add);
minusBtn.addEventListener('click',minus);
divideBtn.addEventListener('click',divide);
timesBtn.addEventListener('click', times);

