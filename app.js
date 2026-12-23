
const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

const buttons = document.querySelectorAll("button");

let expression = "";

function updateDisplay() {
    currentDisplay.textContent = expression || "0";
}

function calculate() {
    try {
        if (!expression) return;

        // Only allow calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        // Handle percentage
        let resultExpression = expression.replace(
            /(\d+\.?\d*)%/g, "($1/100)"
        );

        const result = Function(
            '"use strict"; return (' + resultExpression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        previousDisplay.textContent = expression + " =";
        expression = String(Number(result.toPrecision(12)));

        updateDisplay();

    } catch {
        currentDisplay.textContent = "Error";
        expression = "";
    }
}

function handleInput(value) {

    if (value === "clear") {
        expression = "";
        previousDisplay.textContent = "";
        updateDisplay();
        return;
    }

    if (value === "delete") {
        expression = expression.slice(0, -1);
        updateDisplay();
        return;
    }

    if (value === "calculate") {
        calculate();
        return;
    }

    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;
    }

    expression += value;
    updateDisplay();
}

// Button click events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.action;
        const value = button.dataset.value;

        handleInput(action || value);
    });
});

// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        handleInput(key);
    }
    else if (["+", "-", "*", "/", "%"].includes(key)) {
        handleInput(key);
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleInput("calculate");
    }
    else if (key === "Backspace") {
        handleInput("delete");
    }
    else if (key === "Escape") {
        handleInput("clear");
    }
});
