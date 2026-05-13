function isValid(value, base) {
    const patterns = {
        2: /^[01]+$/,
        8: /^[0-7]+$/,
        10: /^[0-9]+$/,
        16: /^[0-9A-Fa-f]+$/
    };

    return patterns[base].test(value);
}

function convertNumber() {
    const inputValue = document.getElementById("inputValue").value.trim();
    const fromBase = parseInt(document.getElementById("fromBase").value);

    const error = document.getElementById("error");

    if (!isValid(inputValue, fromBase)) {
        error.textContent = "Invalid number for selected base!";
        clearOutputs();
        return;
    }

    error.textContent = "";

    const decimalValue = parseInt(inputValue, fromBase);

    document.getElementById("binary").textContent = decimalValue.toString(2);
    document.getElementById("decimal").textContent = decimalValue.toString(10);
    document.getElementById("octal").textContent = decimalValue.toString(8);
    document.getElementById("hexadecimal").textContent = decimalValue.toString(16).toUpperCase();
}

function clearOutputs() {
    document.getElementById("binary").textContent = "";
    document.getElementById("decimal").textContent = "";
    document.getElementById("octal").textContent = "";
    document.getElementById("hexadecimal").textContent = "";
}