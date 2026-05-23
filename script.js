// ─── CALCULATOR ───────────────────────────────────────────

let expression = '';
let justCalculated = false;

function appendVal(val) {
  const operators = ['+', '-', '*', '/'];
  const lastChar = expression.slice(-1);

  // If just calculated and user types a number, reset
  if (justCalculated) {
    if (!operators.includes(val)) expression = '';
    justCalculated = false;
  }

  // Prevent double operators
  if (operators.includes(val) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1);
  }

  // Prevent leading operator (except minus)
  if (expression === '' && operators.includes(val) && val !== '-') return;

  expression += val;
  updateDisplay();
}

function clearAll() {
  expression = '';
  justCalculated = false;
  document.getElementById('expression').textContent = '';
  document.getElementById('result').textContent = '0';
  document.getElementById('result').className = '';
}

function deleteLast() {
  if (justCalculated) { clearAll(); return; }
  expression = expression.slice(0, -1);
  updateDisplay();
}

function calculate() {
  if (expression === '') return;
  try {
    // Replace display symbols with JS operators
    let evalExpr = expression.replace(/×/g, '*').replace(/÷/g, '/');
    let result = Function('"use strict"; return (' + evalExpr + ')')();

    // Handle division by zero
    if (!isFinite(result)) {
      showResult('Error');
      expression = '';
      return;
    }

    // Round to avoid floating point issues
    result = parseFloat(result.toFixed(10));

    document.getElementById('expression').textContent = expression + ' =';
    showResult(result);
    expression = String(result);
    justCalculated = true;
  } catch (e) {
    showResult('Error');
    expression = '';
  }
}

function showResult(val) {
  const el = document.getElementById('result');
  el.textContent = val;
  el.classList.remove('updated');
  void el.offsetWidth; // reflow for animation reset
  el.classList.add('updated');
}

function updateDisplay() {
  document.getElementById('expression').textContent = expression;
  document.getElementById('result').textContent = expression || '0';
  document.getElementById('result').className = '';
}

// Keyboard support for calculator
document.addEventListener('keydown', function(e) {
  const allowed = ['0','1','2','3','4','5','6','7','8','9','+','-','*','/','.',];
  if (allowed.includes(e.key)) appendVal(e.key);
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') deleteLast();
  else if (e.key === 'Escape') clearAll();
});


// ─── COUNTER ──────────────────────────────────────────────

let count = 0;

function changeCount(amount) {
  count += amount;
  updateCounter();
}

function resetCount() {
  count = 0;
  updateCounter();
  document.getElementById('counter-note').textContent = 'Counter has been reset';
}

function updateCounter() {
  const el = document.getElementById('counter-value');
  const note = document.getElementById('counter-note');

  el.textContent = count;

  // Color based on value
  el.className = count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero';

  // Pop animation
  el.classList.add('pop');
  setTimeout(() => el.classList.remove('pop'), 150);

  // Update note
  if (count > 0) note.textContent = `Counted up ${count} time${count !== 1 ? 's' : ''}`;
  else if (count < 0) note.textContent = `Counted down ${Math.abs(count)} time${Math.abs(count) !== 1 ? 's' : ''}`;
  else note.textContent = 'Click to start counting';
}
