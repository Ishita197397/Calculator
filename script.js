function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

function percentage(a, b) {
  return (a / 100) * b;
}

function operate(op, a, b) {
  if (op === "+") return add(a, b);
  else if (op === "-") return subtract(a, b);
  else if (op === "*") return multiply(a, b);
  else if (op === "/") {
    if (b === 0) return "ERROR";
    else return divide(a, b);
  } else if (op === "%") {
    return percentage(a, b);
  }
}
operate("+", 4, 4);
let buttons = document.querySelector(".buttons");
let buttonText = [
  ["AC", "%", "C", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["00", "0", ".", "="],
];

let n = 5;
let m = 4;
let a = "";
let b = "";
let opr = "";
let firstStored = false;
let displayElement = document.querySelector(".display");
// let output;
let resultDisplayed = false;

for (let i = 0; i < n; i++) {
  let row = document.createElement("div");
  row.className = "row";
  buttons.appendChild(row);
  for (let j = 0; j < m; j++) {
    let col = document.createElement("button");
    row.appendChild(col);
    col.className = "col";
    col.classList.add(buttonText[i][j]);
    col.textContent = buttonText[i][j];
    col.addEventListener("click", () => {
      if (col.textContent === "AC") {
        a = "";
        b = "";
        opr = "";
        firstStored = false;
        displayElement.textContent = "";
        return;
      }
      if (col.textContent === "C") {
        if (firstStored && b !== "") {
          b = b.slice(0, -1);
          displayElement.textContent = b;
        } else if (!firstStored && a !== "") {
          a = a.slice(0, -1);
          displayElement.textContent = a;
        }
        return;
      }

      if (
        col.textContent === "+" ||
        col.textContent === "-" ||
        col.textContent === "*" ||
        col.textContent === "/"
      ) {
        if (a !== "" && b !== "") {
          a = operate(opr, Number(a), Number(b)).toString();
          displayElement.textContent = a;
          b = "";
        }

        opr = col.textContent;
        firstStored = true;

        col.style.backgroundColor = "purple";
        return;
      }

      if (col.textContent === "=") {
        if (a != "" && b != "" && opr != "") {
          displayElement.textContent = operate(opr, Number(a), Number(b));
          a = operate(opr, Number(a), Number(b)).toString();
          b = "";
          opr = "";
          firstStored = false;
          resultDisplayed = true;
        }
        return;
      }

      if (col.textContent === "%") {
        if (a != "" && b != "") {
          a = operate(opr, Number(a), Number(b)).toString();
          displayElement.textContent = a;
          b = "";
        }

        opr = col.textContent;
        firstStored = true;

        col.style.backgroundColor = "purple";
        return;
      }

      if (firstStored) {
        if (resultDisplayed) {
          b = col.textContent;
          resultDisplayed = false;
        } else {
          b += col.textContent;
        }
        displayElement.textContent = b;
      } else {
        if (resultDisplayed) {
          a = col.textContent;
          resultDisplayed = false;
        } else {
          a += col.textContent;
        }
        displayElement.textContent = a;
      }
      4;
    });
  }
}
