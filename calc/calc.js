
let display = document.querySelector(".display");
let buttons = document.querySelectorAll(".btn");

let first = "";
let second = "";
let operator = "";

buttons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        let value = btn.innerHTML;

        if (value >= "0" && value <= "9") {
            display.innerHTML += value;
        }

        else if (value == "C") {
            display.innerHTML = "";
            first = "";
            second = "";
            operator = "";
        }

        else if (value == "+" || value == "-" || value == "x" || value == "÷") {
            first = display.innerHTML;
            operator = value;
            display.innerHTML = "";
        }

        else if (value == "=") {
            second = display.innerHTML;

            let a = Number(first);
            let b = Number(second);
            let result;

            if (operator == "+") {
                result = a + b;
            }
            else if (operator == "-") {
                result = a - b;
            }
            else if (operator == "x") {
                result = a * b;
            }
            else if (operator == "÷") {
                result = a / b;
            }

            display.innerHTML = result;
        }

    });

});
