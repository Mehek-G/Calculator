

const display = document.getElementById("display");
const operators = document.querySelectorAll(".operator");

let firstNum = "";
let secondNum = "";
let operator = "";

let lastOperator = "";
let secondLastNum = "";
let shouldDisplayReset = false;

function appendToDisplay(input) {
    
    if(!isNaN(input) || input === ".") {

        if(input === "." && !shouldDisplayReset && display.value.includes(".")) {
            return;
        }

        if(shouldDisplayReset) {
            display.value = "";
            shouldDisplayReset = false;
            clearActiveOperator();
        }
        display.value += input;

    }

    else {
        handleOperator(input);
    }
}

function handleOperator(op) {
    if (display.value === "" ) {
        return;
    }

    if (operator && !shouldDisplayReset) {
        calculateResult();
    }

    firstNum = display.value;
    operator = op;
    shouldDisplayReset = true;

    highlightOperator(op);
}

function clearDisplay() {
    display.value = "";
    firstNum = "";
    secondNum = "";
    operator = "";
    lastOperator = "";
    secondLastNum = "";
    shouldDisplayReset = false;
    clearActiveOperator();
}

function calculateResult() {

    if (!operator && lastOperator) {
        firstNum = display.value;
        operator = lastOperator;
        secondNum = secondLastNum;
    } else {
        secondNum = display.value;
        lastOperator = operator;
        secondLastNum = secondNum;
    }

    if (!firstNum || !operator || !secondNum) {
        return;
    }

    const num1 = parseFloat(firstNum);
    const num2 = parseFloat(secondNum);

    let result;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 !== 0 ? num1 / num2 : "Error";
            break;
    }

    display.value = result;
    firstNum = result;
    shouldDisplayReset = true;
    clearActiveOperator();
}

function highlightOperator(opSymbol) {
    clearActiveOperator();

    operators.forEach(btn => {
        if (btn.textContent === opSymbol) {
            btn.style.backgroundColor = "darkorange";
        }
    });
}

function clearActiveOperator() {
    operators.forEach(btn => {
        btn.style.backgroundColor = "hsl(36, 82%, 56%)";
    });
}