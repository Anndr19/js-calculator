const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const addBtn = document.getElementById("addBtn");
const resultText = document.getElementById("result");

addBtn.addEventListener("click", function () {
  const num1 = Number(num1Input.value);
  const num2 = Number(num2Input.value);

  const sum = num1 + num2;

  resultText.textContent = "Result: " + sum;
});
