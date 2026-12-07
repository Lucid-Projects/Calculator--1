let runningTotal = 0;
let Buffer = "0";
let previousOperator;

const screen = document.querySelector(".screen");

function buttonClick(value) {
  if (isNaN(value)) {
    handSymbol(value);
  } else {
    handleNumber(value);
  }
  screen.innerText = Buffer;
}

function handSymbol(symbol) {
  switch (symbol) {
    case "C":
      Buffer = "0";
      runningTotal = 0;
      break;
    case "=":
      if (previousOperator === null) {
        return;
      }
      flushOperation(parseInt(Buffer));
      previousOperator = null;
      Buffer = runningTotal;
      runningTotal = 0;
      break;
    case "B":
      if (Buffer.length === 1) {
        Buffer = "0";
      } else {
        Buffer = Buffer.toString(0, Buffer.length - 1);
      }
      break;
    case "+":
    case "-":
    case "*":
    case "÷":
      handleMath(symbol);
      break;
  }
}

function handleMath(symbol) {
  if (Buffer === "0") {
    return;
  }

  const intBuffer = parseInt(Buffer);

  if (runningTotal === 0) {
    runningTotal = intBuffer;
  } else {
    flushOperation(intBuffer);
  }
  previousOperator = symbol;
  Buffer = "0";
}

function flushOperation(intBuffer) {
  if (previousOperator === "+") {
    runningTotal += intBuffer;
  } else if (previousOperator === "-") {
    runningTotal -= intBuffer;
  } else if (previousOperator === "*") {
    runningTotal *= intBuffer;
  } else if (previousOperator === "÷") {
    runningTotal /= intBuffer;
  }
}

function handleNumber(numberString) {
  if (Buffer === "0") {
    Buffer = numberString;
  } else {
    Buffer += numberString;
  }
}

function init() {
  document
    .querySelector(".calc-btns")
    .addEventListener("click", function (event) {
      buttonClick(event.target.innerText);
    });
}

init();
