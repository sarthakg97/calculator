const display = document.getElementById("calc-display");
const expression = document.getElementById("calc-expression");
const buttons = document.querySelectorAll(".calc-key");

let currentInput = "0";
let firstValue = null;
let operator = null;

function updateDisplay(){
    display.textContent = currentInput;
}

buttons.forEach((button)=>{
    button.addEventListener("click", ()=>{
        const digit = button.dataset.digit;
        const op = button.dataset.value;
        const action = button.dataset.action;
        const decimal = button.dataset.decimal;

        if(digit){
            if(currentInput === "0"){
                currentInput = digit;
            }else{
                currentInput += digit;
            }
            updateDisplay();
        }

        if(decimal){
            if(!currentInput.includes(".")){
                currentInput+=".";
            }
            updateDisplay();
        }
        if(op){
            firstValue = parseFloat(currentInput);
            operator = op;
            currentInput = "0";

        }

        if (action === "equals") {

  const secondValue = parseFloat(currentInput);
  let result;

  if (operator === "+") {
    result = firstValue + secondValue;
  }

  if (operator === "-") {
    result = firstValue - secondValue;
  }

  if (operator === "*") {
    result = firstValue * secondValue;
  }

  if (operator === "/") {
    result = firstValue / secondValue;
  }

  currentInput = result.toString();
  updateDisplay();
}

if (action === "clear") {

  currentInput = "0";
  firstValue = null;
  operator = null;

  updateDisplay();
}
    });
});