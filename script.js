const display = document.getElementById("display");
console.log(display);

function calculate() {
    
    try {
    display.value = eval(display.value);
}
catch {
    display.value = "Error";
}

}
