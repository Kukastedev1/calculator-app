// Calculator Application

// Array to store calculation history
const calculationHistory = [];

// Function to add a calculation to history
function addToHistory(operand1, operand2, operator, result) {
  calculationHistory.push({
    operand1,
    operand2,
    operator,
    result
  });
}

// Addition
function add(a, b) {
  const result = a + b;
  addToHistory(a, b, "+", result);
  return result;
}

// Subtraction
function subtract(a, b) {
  const result = a - b;
  addToHistory(a, b, "-", result);
  return result;
}

// Multiplication
function multiply(a, b) {
  const result = a * b;
  addToHistory(a, b, "*", result);
  return result;
}

// Division
function divide(a, b) {
  if (b === 0) {
    return "Error: Division by zero is not allowed.";
  }
  const result = a / b;
  addToHistory(a, b, "/", result);
  return result;
}

// Display calculation history
function displayHistory() {
  if (calculationHistory.length === 0) {
    console.log("No calculations have been made yet.");
    return;
  }

  console.log("Calculation History:");
  calculationHistory.forEach((entry, index) => {
    console.log(
      `${index + 1}: ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`
    );
  });
}
