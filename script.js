// Get reference to the calculator's display input
const calculatorDisplay = document.getElementById(`calculator-display`);

// Variables to store operands, operator, and result
let firstOperand;
let secondOperand;
let operator;
let result;

/* 
 * Remove one character at the end of the display value
 * Used for backspace functionality
 */
function backspace() {
    if (calculatorDisplay.value.length > 0) {
        calculatorDisplay.value = calculatorDisplay.value.substring(0, calculatorDisplay.value.length - 1);
    }
}

/* 
 * Toggle the sign (+/-) of the current display value
 * Multiplies the value by -1
 */
function toggleSign() {
    if (calculatorDisplay.value.trim() !== "") {
        calculatorDisplay.value = Number(calculatorDisplay.value.trim()) * -1;
    }
}

/* 
 * Append the value of the clicked number button to the display
 * Example: pressing "5" will add "5" to the current value
 */
function appendNumber(button) {
    calculatorDisplay.value += button.value;
}

/* 
 * Store the value currently in the display as either the firstOperand or secondOperand
 * This is used when starting a calculation or entering the second number
 */
function storeOperand() {
    const operand = Number(calculatorDisplay.value.trim());

    if (firstOperand == null) {
        firstOperand = operand;
    } else if (secondOperand == null) {
        secondOperand = operand;
    }
}

/* 
 * Store the selected operator (+, -, *, /, %, etc.)
 * If firstOperand is not yet stored, store the current display value as firstOperand
 * Clears the display so the user can enter the second number
 */
function storeOperator(button) {
    const operand = Number(calculatorDisplay.value.trim());
    if (firstOperand == null) {
        firstOperand = operand;
    }
    operator = button.value;
    clearDisplay();
}

/* 
 * Perform calculation based on the stored firstOperand, secondOperand, and operator
 * Includes division by zero check for safety
 */
function calculateResult() {
    storeOperand();

    switch (operator) {
        case `%`:
            result = firstOperand % secondOperand;
            break;
        case `/`:
            result = (secondOperand == 0) ? `Error` : firstOperand / secondOperand;
            break;
        case `*`:
            result = firstOperand * secondOperand;
            break;
        case `-`:
            result = firstOperand - secondOperand;
            break;
        case `+`:
            result = firstOperand + secondOperand;
            break;
        default:
            result = firstOperand;
            break;
    }
}

/* 
 * Clear only the display value
 * Does not reset stored operands or operator
 */
function clearDisplay() {
    calculatorDisplay.value = ``;
}

/* 
 * Completely reset calculator state:
 * Clears display, operands, operator, and result
 */
function reset() {
    clearDisplay();
    firstOperand = null;
    secondOperand = null;
    operator = null;
    result = null;
}

/* 
 * Calculate and display the result of the current operation
 * Updates firstOperand to the result for chained calculations
 */
function displayResult() {
    calculateResult();

    if (firstOperand != null && secondOperand != null) {
        calculatorDisplay.value = result;
    }

    // Prepare for next operation
    firstOperand = result;
    secondOperand = null;
    operator = null;
}
