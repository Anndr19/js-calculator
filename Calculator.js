const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const addBtn = document.getElementById("addBtn");

const multiplyBtn = document.getElementById("multiplyBtn");
const divideBtn = document.getElementById("divideBtn");
const substractBtn = document.getElementById("substractBtn");
const resultText = document.getElementById("result");

const clearBtn = document.getElementById("clearBtn");

addBtn.addEventListener("click", function () {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);
  const sum = num1 + num2;

  resultText.textContent = "Result: " + sum;
});

substractBtn.addEventListener("click", function () {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);
  const result = num1 - num2;

  resultText.textContent = "Result: " + result;
});

multiplyBtn.addEventListener("click", function () {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);
  const result = num1 * num2;

  resultText.textContent = "Result: " + result;
});

divideBtn.addEventListener("click", function () {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  if (num2 === 0) {
    resultText.textContent = "Result: Cannot divide by zero";
  } else {
    const result = num1 / num2;
    resultText.textContent = "Result: " + result;
  }
});

clearBtn.addEventListener("click", function () {
  num1Input.value = "";
  num2Input.value = "";
  resultText.textContent = "Result: ";
});
