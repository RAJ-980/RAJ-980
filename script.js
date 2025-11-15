let clientWeight = document.querySelector("#clientWeight");
let clientHeight = document.querySelector("#clientHeight");
let bmiVal = document.querySelector("#bmiVal");
let form = document.querySelector("form");
let calculate = document.querySelector("#calculate");
let typeWt = document.querySelector("#typeWt");
let displayAfter = document.querySelector("h4");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    bmiVal.innerText = (clientWeight.value / ((clientHeight.value * 0.01) * (clientHeight.value * 0.01))).toFixed(2);
    let realBmi = bmiVal.innerText;
    if (realBmi < 18.5) {
        typeWt.innerText = "Underweight";
        displayAfter.style.color = "blue";
    }
    else if (realBmi >= 18.5 && realBmi <= 24.9) {
        typeWt.innerText = "Normal Weight";
        displayAfter.style.color = "green";

    }
    else if (realBmi >= 25 && realBmi <= 29.9) {
        typeWt.innerText = "Over Weight";
        displayAfter.style.color = "orange";

    }
    else {
        typeWt.innerText = "Obese";
        displayAfter.style.color = "red";
    }
    displayAfter.style.display = "inline-block";
})