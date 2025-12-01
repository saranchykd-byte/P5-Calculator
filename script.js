const display = document.getElementById('display');
let currentInput = '';
let expression = '';

function formatNumber(num) {
  if (!num) return '0';
  if (num.includes('.')) {
    let [intPart, decPart] = num.split('.');
    return parseInt(intPart).toLocaleString() + '.' + decPart;
  } else {
    return parseInt(num).toLocaleString();
  }
}

function appendNumber(num) {
  if (num === '.' && currentInput.includes('.')) return;
  currentInput += num;
  updateDisplay();
}

function appendOperator(op) {
  if (currentInput !== '') {
    expression += currentInput;
    currentInput = '';
  }
  if (op !== '%' || expression) {
    expression += op;
  }
  updateDisplay();
}

function clearDisplay() {
  currentInput = '';
  expression = '';
  updateDisplay();
}

function calculate() {
  try {
    if (currentInput !== '') expression += currentInput;
    let result = Function('"use strict";return (' + expression.replace(/÷/g,'/').replace(/×/g,'*') + ')')();
    currentInput = result.toString();
    expression = '';
    updateDisplay();
  } catch {
    display.textContent = 'Error';
    currentInput = '';
    expression = '';
  }
}

function updateDisplay() {
  if (currentInput !== '') {
    display.textContent = formatNumber(currentInput);
  } else if (expression !== '') {
    display.textContent = expression;
  } else {
    display.textContent = '0';
  }
}
