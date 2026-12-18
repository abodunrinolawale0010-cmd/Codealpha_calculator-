
const currentOperandElement = document.getElementById("current-operand");
const previousOperandElement = document.getElementById("previous-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentOperand = "0";
let previousOperand = "";
let operation = null;
let shouldResetScreen = false;

// Update calculator display
function updateDisplay() {
  currentOperandElement.textContent = currentOperand;

  if (operation !== null && previousOperand !== "") {
    previousOperandElement.textContent =
      `${previousOperand} ${operation}`;
  } else {
    previousOperandElement.textContent = "";
  }
}

// Add numbers
function appendNumber(number) {
  if (shouldResetScreen) {
    currentOperand = "0";
    shouldResetScreen = false;
  }

  if (number === "." && currentOperand.includes(".")) return;

  if (number === "." && currentOperand === "") {
    currentOperand = "0";
  }

  if (currentOperand === "0" && number !== ".") {
    currentOperand = number;
  } else {
    currentOperand += number;
  }

  updateDisplay();
}

// Select operation
function chooseOperation(selectedOperation) {
  if (currentOperand === "Error") return;

  if (operation !== null && !shouldResetScreen) {
    calculate();
  }

  previousOperand = currentOperand;
  operation = selectedOperation;
  shouldResetScreen = true;

  updateDisplay();
}

// Perform calculation
function calculate() {
  if (operation === null || previousOperand === "") return;

  const firstNumber = parseFloat(previousOperand);
  const secondNumber = parseFloat(currentOperand);

  let result;

  switch (operation) {
    case "+":
      result = firstNumber + secondNumber;
      break;

    case "−":
      result = firstNumber - secondNumber;
      break;

    case "×":
      result = firstNumber * secondNumber;
      break;

    case "÷":
      if (secondNumber === 0) {
        currentOperand = "Error";
        previousOperand = "";
        operation = null;
        shouldResetScreen = true;
        updateDisplay();
        return;
      }

      result = firstNumber / secondNumber;
      break;

    default:
      return;
  }

  currentOperand = String(
    Number.parseFloat(result.toPrecision(12))
  );

  previousOperand = "";
  operation = null;
  shouldResetScreen = true;

  updateDisplay();
}

// Clear calculator
function clearCalculator() {
  currentOperand = "0";
  previousOperand = "";
  operation = null;
  shouldResetScreen = false;

  updateDisplay();
}

// Delete last digit
function deleteNumber() {
  if (shouldResetScreen || currentOperand === "Error") {
    currentOperand = "0";
    shouldResetScreen = false;
  } else {
    currentOperand = currentOperand.slice(0, -1);

    if (currentOperand === "" || currentOperand === "-") {
      currentOperand = "0";
    }
  }

  updateDisplay();
}

// Button event listeners
numberButtons.forEach(button => {
  button.addEventListener("click", () => {
    appendNumber(button.dataset.number);
  });
});

operationButtons.forEach(button => {
  button.addEventListener("click", () => {
    chooseOperation(button.dataset.operation);
  });
});

actionButtons.forEach(button => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "clear") {
      clearCalculator();
    }

    if (action === "delete") {
      deleteNumber();
    }

    if (action === "equals") {
      calculate();
    }
  });
});

// Keyboard support
document.addEventListener("keydown", event => {
  if (event.key >= "0" && event.key <= "9") {
    appendNumber(event.key);
  }

  if (event.key === ".") {
    appendNumber(".");
  }

  if (event.key === "+") {
    chooseOperation("+");
  }

  if (event.key === "-") {
    chooseOperation("−");
  }

  if (event.key === "*") {
    chooseOperation("×");
  }

  if (event.key === "/") {
    event.preventDefault();
    chooseOperation("÷");
  }

  if (event.key === "Enter" || event.key === "=") {
    calculate();
  }

  if (event.key === "Backspace") {
    deleteNumber();
  }

  if (event.key === "Escape") {
    clearCalculator();
  }
});

// Initial display
updateDisplay();
