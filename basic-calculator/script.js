/* ============================================
   Basic Calculator - Script.js
   Complete Calculator Logic with BODMAS
   ============================================ */

// ============================================
// STATE MANAGEMENT
// ============================================

const CalculatorState = {
    // Current input from user
    currentInput: '0',
    
    // Stores the full expression being built
    expression: '',
    
    // Array of numbers for chaining operations
    numbers: [],
    
    // Array of operators for chaining
    operators: [],
    
    // Flag to track if equals was just pressed
    justCalculated: false,
    
    // Memory value
    memory: 0,
    
    // Flag for error state
    hasError: false
};

// ============================================
// DOM ELEMENTS
// ============================================

const DisplayElements = {
    input: null,
    result: null,
    memoryIndicator: null,
    displaySection: null,
    previous: null
};

// ============================================
// INITIALIZATION
// ============================================

function initializeCalculator() {
    // Cache DOM elements
    DisplayElements.input = document.getElementById('displayInput');
    DisplayElements.result = document.getElementById('displayResult');
    DisplayElements.memoryIndicator = document.getElementById('memoryIndicator');
    DisplayElements.displaySection = document.querySelector('.display-section');
    DisplayElements.previous = document.getElementById('displayPrevious');
    
    // Set up event listeners
    setupButtonListeners();
    setupKeyboardListeners();
    
    // Initial render
    updateDisplay();
}

// ============================================
// BUTTON EVENT HANDLERS
// ============================================

function setupButtonListeners() {
    // Get all buttons
    const buttons = document.querySelectorAll('.btn, .memory-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            handleButtonClick(button);
        });
    });
}

function handleButtonClick(button) {
    // Get action or value from data attributes
    const action = button.dataset.action;
    const value = button.dataset.value;
    
    // Handle based on action type
    if (value !== undefined) {
        // It's a number button
        handleNumberInput(value);
    } else if (action) {
        // It's a function/operator button
        handleAction(action);
    }
    
    // Update display
    updateDisplay();
}

// ============================================
// INPUT HANDLERS
// ============================================

function handleNumberInput(value) {
    // Reset error state if exists
    if (CalculatorState.hasError) {
        clearCalculator();
    }
    
    // If just calculated, start fresh
    if (CalculatorState.justCalculated) {
        CalculatorState.currentInput = '';
        CalculatorState.justCalculated = false;
        // Clear previous display when starting new number after equals
        DisplayElements.previous.textContent = '';
        DisplayElements.previous.classList.remove('show');
    }
    
    // Trigger slide animation when typing second number (after operator)
    if (CalculatorState.operators.length > 0 && !CalculatorState.justCalculated) {
        DisplayElements.previous.classList.remove('slide');
        void DisplayElements.previous.offsetWidth; // Force reflow
        DisplayElements.previous.classList.add('slide');
    }
    
    // Handle zero specially
    if (value === '0') {
        // Don't allow starting with 0 if input is empty
        if (CalculatorState.currentInput === '' || CalculatorState.currentInput === '0') {
            return;
        }
    }
    
    // Replace initial zero or empty, or append
    if (CalculatorState.currentInput === '0' || CalculatorState.currentInput === '') {
        CalculatorState.currentInput = value;
    } else {
        // Check for input length limit
        if (CalculatorState.currentInput.length >= 15) {
            return; // Prevent overflow
        }
        CalculatorState.currentInput += value;
    }
    
    // Update expression
    updateExpression();
}

function handleDecimal() {
    // Reset error state
    if (CalculatorState.hasError) {
        clearCalculator();
        CalculatorState.currentInput = '0.';
        updateExpression();
        return;
    }
    
    // If just calculated, start fresh with 0.
    if (CalculatorState.justCalculated) {
        CalculatorState.currentInput = '0.';
        CalculatorState.justCalculated = false;
        updateExpression();
        return;
    }
    
    // If current input is empty (waiting for second number after operator), start with 0.
    if (CalculatorState.currentInput === '') {
        CalculatorState.currentInput = '0.';
        updateExpression();
        return;
    }
    
    // Check if current input already has decimal
    if (CalculatorState.currentInput.includes('.')) {
        return; // Don't add another decimal
    }
    
    // Add decimal point
    CalculatorState.currentInput += '.';
    updateExpression();
}

// ============================================
// ACTION HANDLERS
// ============================================

function handleAction(action) {
    // Reset error state for most actions
    if (!['backspace'].includes(action) && CalculatorState.hasError) {
        clearCalculator();
        return;
    }
    
    switch (action) {
        case 'clear':
            clearCalculator();
            break;
        case 'backspace':
            handleBackspace();
            break;
        case 'percent':
            handlePercent();
            break;
        case 'sqrt':
            handleSquareRoot();
            break;
        case 'add':
            handleOperator('+');
            break;
        case 'subtract':
            handleOperator('-');
            break;
        case 'multiply':
            handleOperator('×');
            break;
        case 'divide':
            handleOperator('÷');
            break;
        case 'equals':
            handleEquals();
            break;
        case 'mc':
            handleMemoryClear();
            break;
        case 'mr':
            handleMemoryRecall();
            break;
        case 'm+':
            handleMemoryAdd();
            break;
        case 'm-':
            handleMemorySubtract();
            break;
    }
}

// ============================================
// OPERATOR HANDLING
// ============================================

function handleOperator(operator) {
    // If just calculated, start new expression with that result
    if (CalculatorState.justCalculated) {
        CalculatorState.numbers = [CalculatorState.currentInput];
        CalculatorState.operators = [operator];
        CalculatorState.justCalculated = false;
        // Clear display for new input
        CalculatorState.currentInput = '';
        // Trigger slide animation
        DisplayElements.previous.classList.remove('slide');
        void DisplayElements.previous.offsetWidth;
        DisplayElements.previous.classList.add('slide');
        updateExpression();
        return;
    }
    
    // If we have a current input, add it to numbers array
    if (CalculatorState.currentInput !== '') {
        CalculatorState.numbers.push(CalculatorState.currentInput);
    } else if (CalculatorState.numbers.length === 0) {
        // No number entered yet, just replace/update operator if exists
        // Don't add operator without a number
        // Just update the operator if we have one
        if (CalculatorState.operators.length > 0) {
            CalculatorState.operators[CalculatorState.operators.length - 1] = operator;
            updateExpression();
            return;
        }
    }
    
    // Add the operator
    CalculatorState.operators.push(operator);
    
    // Clear display for new input
    CalculatorState.currentInput = '';
    
    // Trigger slide animation
    DisplayElements.previous.classList.remove('slide');
    void DisplayElements.previous.offsetWidth;
    DisplayElements.previous.classList.add('slide');
    
    CalculatorState.justCalculated = false;
    
    updateExpression();
}

function updateExpression() {
    // Build expression from arrays
    if (CalculatorState.operators.length > 0) {
        let expr = '';
        // Add all numbers and operators
        for (let i = 0; i < CalculatorState.numbers.length; i++) {
            expr += CalculatorState.numbers[i];
            if (i < CalculatorState.operators.length) {
                expr += ' ' + CalculatorState.operators[i] + ' ';
            }
        }
        // Add current input if not empty
        if (CalculatorState.currentInput !== '') {
            expr += CalculatorState.currentInput;
        }
        CalculatorState.expression = expr;
    } else {
        CalculatorState.expression = CalculatorState.currentInput || '0';
    }
}

// ============================================
// CALCULATION LOGIC
// ============================================

function handleEquals() {
    // Add current input to numbers if we have operators
    if (CalculatorState.operators.length > 0 && CalculatorState.currentInput !== '') {
        CalculatorState.numbers.push(CalculatorState.currentInput);
    }
    
    // Check if we have enough to calculate
    // Numbers should be operators + 1
    const expectedNumbers = CalculatorState.operators.length + 1;
    if (CalculatorState.numbers.length < 2 || CalculatorState.operators.length === 0 || CalculatorState.numbers.length !== expectedNumbers) {
        // Just show current input as result (or 0 if empty)
        if (CalculatorState.hasError) {
            clearCalculator();
        }
        return;
    }
    
    // Validate all numbers are valid
    for (const num of CalculatorState.numbers) {
        if (isNaN(parseFloat(num))) {
            showError("Invalid input");
            return;
        }
    }
    
    // Perform BODMAS calculation
    const result = calculateBODMAS(CalculatorState.numbers, CalculatorState.operators);
    
    if (result === null) {
        return; // Error occurred
    }
    
    // Store result and reset state
    CalculatorState.currentInput = result;
    CalculatorState.numbers = [];
    CalculatorState.operators = [];
    CalculatorState.justCalculated = true;
    CalculatorState.expression = result;
    
    // Show result in result display
    DisplayElements.result.textContent = `= ${result}`;
    DisplayElements.result.classList.add('show');
    
    // Trigger animation
    triggerResultAnimation();
}

// BODMAS calculation - handles multiplication/division first, then addition/subtraction
function calculateBODMAS(numbers, operators) {
    if (numbers.length === 0) return null;
    if (numbers.length === 1) {
        const val = parseFloat(numbers[0]);
        return isNaN(val) ? null : numbers[0];
    }
    
    // Make copies to avoid modifying original
    let nums = [...numbers];
    let ops = [...operators];
    
    // Validate all numbers are valid
    for (const num of nums) {
        if (isNaN(parseFloat(num))) {
            return null;
        }
    }
    
    // First pass: handle × and ÷ (left to right)
    let i = 0;
    while (i < ops.length) {
        if (ops[i] === '×' || ops[i] === '÷') {
            const result = performCalculation(nums[i], nums[i + 1], ops[i]);
            if (result === null) return null;
            nums.splice(i, 2, result);
            ops.splice(i, 1);
        } else {
            i++;
        }
    }
    
    // Second pass: handle + and - (left to right)
    i = 0;
    while (i < ops.length) {
        const result = performCalculation(nums[i], nums[i + 1], ops[i]);
        if (result === null) return null;
        nums.splice(i, 2, result);
        ops.splice(i, 1);
    }
    
    return nums[0];
}

function performCalculation(num1Str, num2Str, operator) {
    const num1 = parseFloat(num1Str);
    const num2 = parseFloat(num2Str);
    
    let result;
    
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '×':
            result = num1 * num2;
            break;
        case '÷':
            // Check for division by zero
            if (num2 === 0) {
                showError("Cannot divide by zero");
                return null;
            }
            result = num1 / num2;
            break;
        default:
            return null;
    }
    
    // Round to avoid floating point errors
    result = roundResult(result);
    
    // Format result
    return formatResult(result);
}

function roundResult(num) {
    // Handle very small numbers close to zero
    if (Math.abs(num) < 0.0000000001) {
        return 0;
    }
    
    // Round to reasonable precision
    return Math.round(num * 100000000) / 100000000;
}

function formatResult(num) {
    // Convert to string
    let result = num.toString();
    
    // If result is very long, use scientific notation or round
    if (result.length > 15) {
        // Check if it's an integer
        if (Number.isInteger(num)) {
            return num.toLocaleString();
        }
        // Round to reasonable digits
        result = num.toPrecision(10);
    }
    
    return result;
}

// ============================================
// SPECIAL FUNCTIONS
// ============================================

function handlePercent() {
    const currentValue = parseFloat(CalculatorState.currentInput);
    
    if (isNaN(currentValue)) {
        return;
    }
    
    // If there are operators, calculate percentage of last number
    if (CalculatorState.operators.length > 0 && CalculatorState.numbers.length > 0) {
        const lastNumber = CalculatorState.numbers[CalculatorState.numbers.length - 1];
        const baseValue = parseFloat(lastNumber);
        const percentValue = (baseValue * currentValue) / 100;
        CalculatorState.currentInput = formatResult(percentValue);
    } else {
        // Just divide by 100
        CalculatorState.currentInput = formatResult(currentValue / 100);
    }
    
    updateExpression();
}

function handleSquareRoot() {
    const currentValue = parseFloat(CalculatorState.currentInput);
    
    if (isNaN(currentValue)) {
        return;
    }
    
    // Check for negative square root
    if (currentValue < 0) {
        showError("Invalid input");
        return;
    }
    
    const result = Math.sqrt(currentValue);
    CalculatorState.currentInput = formatResult(result);
    
    // If there's a pending operation, clear it
    if (!CalculatorState.justCalculated && CalculatorState.operators.length > 0) {
        CalculatorState.numbers = [];
        CalculatorState.operators = [];
    }
    
    updateExpression();
}

function handleBackspace() {
    // Handle error state
    if (CalculatorState.hasError) {
        clearCalculator();
        return;
    }
    
    // If just calculated, clear everything
    if (CalculatorState.justCalculated) {
        clearCalculator();
        return;
    }
    
    // Remove last character
    if (CalculatorState.currentInput.length > 1) {
        CalculatorState.currentInput = CalculatorState.currentInput.slice(0, -1);
    } else {
        CalculatorState.currentInput = '0';
    }
    
    updateExpression();
}

// ============================================
// CLEAR FUNCTIONS
// ============================================

function clearCalculator() {
    CalculatorState.currentInput = '0';
    CalculatorState.expression = '';
    CalculatorState.numbers = [];
    CalculatorState.operators = [];
    CalculatorState.justCalculated = false;
    CalculatorState.hasError = false;
    
    // Clear result display
    DisplayElements.result.textContent = '';
    DisplayElements.result.classList.remove('show');
    
    // Clear previous display
    DisplayElements.previous.textContent = '';
    DisplayElements.previous.classList.remove('show');
    
    // Remove error styling
    DisplayElements.displaySection.classList.remove('error');
    
    updateDisplay();
}

// ============================================
// ERROR HANDLING
// ============================================

function showError(message) {
    CalculatorState.hasError = true;
    CalculatorState.currentInput = message;
    CalculatorState.expression = message;
    CalculatorState.numbers = [];
    CalculatorState.operators = [];
    CalculatorState.justCalculated = false;
    
    // Show error styling
    DisplayElements.displaySection.classList.add('error');
    DisplayElements.result.textContent = '';
    DisplayElements.result.classList.remove('show');
    
    updateDisplay();
    
    // Remove error class after animation
    setTimeout(() => {
        DisplayElements.displaySection.classList.remove('error');
    }, 400);
}

// ============================================
// MEMORY FUNCTIONS
// ============================================

function handleMemoryClear() {
    CalculatorState.memory = 0;
    updateMemoryIndicator();
}

function handleMemoryRecall() {
    if (CalculatorState.memory === 0) {
        return; // Nothing to recall
    }
    
    // If just calculated or error, start fresh
    if (CalculatorState.justCalculated || CalculatorState.hasError) {
        CalculatorState.currentInput = formatResult(CalculatorState.memory);
        CalculatorState.hasError = false;
        CalculatorState.justCalculated = false;
    } else {
        // Append to current input (but handle carefully)
        const currentValue = parseFloat(CalculatorState.currentInput);
        if (currentValue === 0 || CalculatorState.currentInput === '0') {
            CalculatorState.currentInput = formatResult(CalculatorState.memory);
        } else {
            CalculatorState.currentInput += formatResult(CalculatorState.memory);
        }
    }
    
    updateExpression();
}

function handleMemoryAdd() {
    const currentValue = parseFloat(CalculatorState.currentInput);
    
    if (isNaN(currentValue)) {
        return;
    }
    
    CalculatorState.memory += currentValue;
    CalculatorState.memory = roundResult(CalculatorState.memory);
    
    // If there are operators pending, complete the operation first
    if (CalculatorState.operators.length > 0) {
        handleEquals();
    }
    
    updateMemoryIndicator();
}

function handleMemorySubtract() {
    const currentValue = parseFloat(CalculatorState.currentInput);
    
    if (isNaN(currentValue)) {
        return;
    }
    
    CalculatorState.memory -= currentValue;
    CalculatorState.memory = roundResult(CalculatorState.memory);
    
    // If there are operators pending, complete the operation first
    if (CalculatorState.operators.length > 0) {
        handleEquals();
    }
    
    updateMemoryIndicator();
}

function updateMemoryIndicator() {
    if (CalculatorState.memory !== 0) {
        DisplayElements.memoryIndicator.textContent = 'M';
        DisplayElements.memoryIndicator.classList.add('active');
    } else {
        DisplayElements.memoryIndicator.textContent = '';
        DisplayElements.memoryIndicator.classList.remove('active');
    }
}

// ============================================
// DISPLAY UPDATES
// ============================================

function updateDisplay() {
    // Update input display (current number)
    // Show placeholder if empty but we have operators (waiting for next number)
    const displayValue = (CalculatorState.currentInput === '' && CalculatorState.operators.length > 0) 
        ? '0' 
        : (CalculatorState.currentInput === '' ? '0' : CalculatorState.currentInput);
    DisplayElements.input.textContent = displayValue;
    
    // Update previous display (all previous numbers + operators)
    if (CalculatorState.operators.length > 0 && CalculatorState.numbers.length > 0) {
        let prevText = '';
        for (let i = 0; i < CalculatorState.numbers.length; i++) {
            if (CalculatorState.numbers[i] !== '') {
                prevText += CalculatorState.numbers[i];
                if (i < CalculatorState.operators.length) {
                    prevText += ' ' + CalculatorState.operators[i] + ' ';
                }
            }
        }
        DisplayElements.previous.textContent = prevText;
        DisplayElements.previous.classList.add('show');
    } else if (CalculatorState.justCalculated) {
        // Show the result in previous when equals was pressed
        DisplayElements.previous.textContent = CalculatorState.currentInput;
        DisplayElements.previous.classList.add('show');
    } else {
        DisplayElements.previous.textContent = '';
        DisplayElements.previous.classList.remove('show');
    }
    
    // Update operator button states
    updateOperatorButtons();
}

function updateOperatorButtons() {
    // Remove active class from all operator buttons
    const operatorButtons = document.querySelectorAll('.operator-btn');
    operatorButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to last operator (the one waiting for input)
    if (CalculatorState.operators.length > 0) {
        const lastOperator = CalculatorState.operators[CalculatorState.operators.length - 1];
        const activeBtn = document.querySelector(`[data-action="${getOperatorAction(lastOperator)}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }
}

function getOperatorAction(operator) {
    switch (operator) {
        case '+': return 'add';
        case '-': return 'subtract';
        case '×': return 'multiply';
        case '÷': return 'divide';
        default: return null;
    }
}

function triggerResultAnimation() {
    DisplayElements.displaySection.classList.add('result-animation');
    
    setTimeout(() => {
        DisplayElements.displaySection.classList.remove('result-animation');
    }, 300);
}

// ============================================
// KEYBOARD SUPPORT
// ============================================

function setupKeyboardListeners() {
    document.addEventListener('keydown', (e) => {
        // Prevent default for calculator keys
        const key = e.key;
        
        // Numbers
        if (/^[0-9]$/.test(key)) {
            e.preventDefault();
            handleNumberInput(key);
            updateDisplay();
            return;
        }
        
        // Decimal
        if (key === '.') {
            e.preventDefault();
            handleDecimal();
            updateDisplay();
            return;
        }
        
        // Operators
        if (key === '+' || key === '-') {
            e.preventDefault();
            handleOperator(key);
            updateDisplay();
            return;
        }
        
        if (key === '*') {
            e.preventDefault();
            handleOperator('×');
            updateDisplay();
            return;
        }
        
        if (key === '/') {
            e.preventDefault();
            handleOperator('÷');
            return;
        }
        
        // Enter for equals
        if (key === 'Enter' || key === '=') {
            e.preventDefault();
            handleEquals();
            updateDisplay();
            return;
        }
        
        // Backspace for delete
        if (key === 'Backspace') {
            e.preventDefault();
            handleBackspace();
            updateDisplay();
            return;
        }
        
        // Escape for clear
        if (key === 'Escape') {
            e.preventDefault();
            clearCalculator();
            return;
        }
        
        // Percent key
        if (key === '%') {
            e.preventDefault();
            handlePercent();
            updateDisplay();
            return;
        }
    });
}

// ============================================
// INITIALIZE ON DOM LOAD
// ============================================

document.addEventListener('DOMContentLoaded', initializeCalculator);
