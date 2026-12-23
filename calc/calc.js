
let display = document.querySelector(".display");
let buttons = document.querySelectorAll(".btn");

let first = "";
let second = "";
let operator = "";

buttons.forEach(function(btn) {

    btn.addEventListener("click", function() {

        let value = btn.textContent;

        // Numbers
        if (value >= "0" && value <= "9") {
            display.textContent += value;
        }

        // Clear
        else if (value == "C") {
            display.textContent = "";
            first = "";
            second = "";
            operator = "";
        }

        // Operators
        else if (value == "+" || value == "-" || value == "x" || value == "÷") {

            if (display.textContent == "") {
                return;
            }

            first = display.textContent;
            operator = value;

            // Display operation
            display.textContent += " " + operator + " ";
        }

        // Equal
        else if (value == "=") {

            let parts = display.textContent.split(" " + operator + " ");

            if (parts.length != 2) {
                return;
            }

            first = Number(parts[0]);
            second = Number(parts[1]);

            let result;

            if (operator == "+") {
                result = first + second;
            }
            else if (operator == "-") {
                result = first - second;
            }
            else if (operator == "x") {
                result = first * second;
            }
            else if (operator == "÷") {

                if (second == 0) {
                    display.textContent = "Cannot divide by zero";
                    return;
                }

                result = first / second;
            }

            display.textContent = result;

            first = "";
            second = "";
            operator = "";
        }

    });

});
