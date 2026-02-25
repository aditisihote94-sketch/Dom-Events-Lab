/*-------------------------------- Constants --------------------------------*/



/*-------------------------------- Variables --------------------------------*/

let currentInput = "";


/*------------------------ Cached Element References ------------------------*/

const display = document.querySelector(".display");
const buttons = document.querySelectorAll(".button");


/*----------------------------- Event Listeners -----------------------------*/

buttons.forEach(button => {
  button.addEventListener("click", handleClick);
});


/*-------------------------------- Functions --------------------------------*/

function handleClick(event) {
  const value = event.target.textContent;

  if (value === "C") {
    currentInput = "";
    display.textContent = "";
    return;
  }

  if (value === "=") {
    calculate();
    return;
  }

  currentInput += value;
  display.textContent = currentInput;
}

function calculate() {
  try {
    currentInput = eval(currentInput).toString();
    display.textContent = currentInput;
  } catch (error) {
    display.textContent = "Error";
    currentInput = "";
  }
}