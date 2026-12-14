"use strict";

function tokenize(expression) {
  const normalized = expression.replace(/×/g, "*").replace(/÷/g, "/");
  const tokens = [];
  let i = 0;

  while (i < normalized.length) {
    const ch = normalized[i];

    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let numStr = "";
      let dotCount = 0;
      while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
        if (normalized[i] === ".") {
          dotCount += 1;
          if (dotCount > 1) {
            throw new SyntaxError("Format angka desimal tidak valid");
          }
        }
        numStr += normalized[i];
        i += 1;
      }
      if (numStr === ".") {
        throw new SyntaxError("Angka tidak valid");
      }
      tokens.push({ type: "NUMBER", value: Number(numStr) });
      continue;
    }

    if ("+-*/".includes(ch)) {
      tokens.push({ type: "OP", value: ch });
      i += 1;
      continue;
    }

    throw new SyntaxError(`Karakter tidak diizinkan: ${ch}`);
  }

  return tokens;
}

function evaluateExpression(expression) {
  const trimmed = String(expression || "").trim();
  if (!trimmed) {
    return "";
  }

  const tokens = tokenize(trimmed);
  if (tokens.length === 0) {
    return "";
  }

  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function consume() {
    const tok = tokens[pos];
    pos += 1;
    return tok;
  }

  function parseExpression() {
    let left = parseTerm();
    while (peek() && peek().type === "OP" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parseFactor();
    while (peek() && peek().type === "OP" && (peek().value === "*" || peek().value === "/")) {
      const op = consume().value;
      const right = parseFactor();
      if (op === "/") {
        if (right === 0) {
          throw new RangeError("Pembagian dengan nol tidak diperbolehkan");
        }
        left /= right;
      } else {
        left *= right;
      }
    }
    return left;
  }

  function parseFactor() {
    const tok = peek();
    if (!tok) {
      throw new SyntaxError("Ekspresi tidak lengkap");
    }
    if (tok.type === "OP" && (tok.value === "+" || tok.value === "-")) {
      consume();
      const val = parseFactor();
      return tok.value === "-" ? -val : val;
    }
    if (tok.type === "NUMBER") {
      consume();
      return tok.value;
    }
    throw new SyntaxError("Token tidak terduga");
  }

  const result = parseExpression();
  if (pos !== tokens.length) {
    throw new SyntaxError("Ekspresi tidak valid");
  }
  if (!Number.isFinite(result)) {
    throw new RangeError("Hasil di luar batas angka valid");
  }

  const normalizedResult = Number(result.toPrecision(12));
  return Object.is(normalizedResult, -0) ? "0" : String(normalizedResult);
}

if (typeof document !== "undefined") {
  const display = document.getElementById("display");
  const buttonsContainer = document.querySelector(".buttons");
  const OPERATORS = new Set(["+", "-", "×", "÷"]);

  function resetIfError() {
    if (display.value === "Error") {
      display.value = "";
    }
  }

  function appendToDisplay(value) {
    resetIfError();
    const current = display.value;
    const lastChar = current.slice(-1);

    // Prevent consecutive duplicate operators (allow unary minus after × or ÷)
    if (OPERATORS.has(value)) {
      if (!current && value !== "-") {
        return;
      }
      if (OPERATORS.has(lastChar)) {
        if (value === "-" && (lastChar === "×" || lastChar === "÷")) {
          display.value += value;
          return;
        }
        display.value = current.slice(0, -1) + value;
        return;
      }
    }

    // Prevent multiple decimal points inside the same number segment
    if (value === ".") {
      const lastNumberSegment = current.split(/[+\-×÷]/).pop() || "";
      if (lastNumberSegment.includes(".")) {
        return;
      }
      if (lastNumberSegment === "") {
        display.value += "0.";
        return;
      }
    }

    display.value += value;
  }

  function clearDisplay() {
    display.value = "";
  }

  function deleteLast() {
    resetIfError();
    display.value = display.value.slice(0, -1);
  }

  function calculate() {
    if (!display.value || display.value === "Error") {
      return;
    }
    try {
      display.value = evaluateExpression(display.value);
    } catch (_error) {
      display.value = "Error";
    }
  }

  if (buttonsContainer) {
    buttonsContainer.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) {
        return;
      }
      const { action, value } = button.dataset;
      if (action === "clear") {
        clearDisplay();
      } else if (action === "delete") {
        deleteLast();
      } else if (action === "calculate") {
        calculate();
      } else if (value) {
        appendToDisplay(value);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (/^[0-9.]$/.test(key)) {
      appendToDisplay(key);
    } else if (key === "+" || key === "-") {
      appendToDisplay(key);
    } else if (key === "*") {
      appendToDisplay("×");
    } else if (key === "/") {
      event.preventDefault();
      appendToDisplay("÷");
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    } else if (key === "Backspace") {
      deleteLast();
    } else if (key === "Escape" || key === "Delete") {
      clearDisplay();
    }
  });
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { evaluateExpression, tokenize };
}
