const number1 = document.querySelector("#num1");
const number2 = document.querySelector("#num2");
const add = document.querySelector("#add");
const sub = document.querySelector("#sub");
const mul = document.querySelector("#mul");
const div = document.querySelector("#div");
const mod = document.querySelector("#mod");
const pow = document.querySelector("#pow");
const sqrt = document.querySelector("#sqrt");
const solution = document.querySelector("#result");
const clearbtn = document.querySelector("#clear");
const errorMsg = document.querySelector("#error")

function calculate(operation) {
    solution.textContent = "Result: "
    clearError()
    const num1 = Number(number1.value);
    const num2 = Number(number2.value);
    let ans;

    switch (operation) {
        case "+":
            ans = num1 + num2
            break;
        case "-":
            ans = num1 - num2
            break;
        case "*":
            ans = num1 * num2
            break;
        case "/":
            if (num2 === 0) {
                showError("Cannot divide by 0")
                return
            }
            ans = num1 / num2
            break;

        case "^":
            ans = Math.pow(num1, num2)
            break;

        case "%":
            if (num2 === 0) {
                showError("Cannot divide by 0")
                return
            }
            ans = num1 % num2
            break;

        case "sqrt":
            if (num1 < 0) {
                showError("Please enter non-negative number")
                return
            }
            ans = Math.sqrt(num1)
            break;
    }

    ans = Number(ans.toFixed(10))
    solution.textContent = "Result: " + ans;
}

add.addEventListener("click", () => calculate("+"));
sub.addEventListener("click", () => calculate("-"));
mul.addEventListener("click", () => calculate("*"));
div.addEventListener("click", () => calculate("/"));
mod.addEventListener("click", () => calculate("%"));
pow.addEventListener("click", () => calculate("^"));
sqrt.addEventListener("click", () => calculate("sqrt"));

clearbtn.addEventListener("click", function () {
    number1.value = "";
    number2.value = "";
    solution.textContent = "Result: ";
    clearError()
})

//Show Error function
function showError(msg) {
    errorMsg.classList.remove("hidden")
    errorMsg.textContent = msg
}

//Clear Error Function
function clearError() {
    errorMsg.classList.add("hidden")
}
number1.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        number2.focus()
    }
})
number2.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        add.focus()
    }
})