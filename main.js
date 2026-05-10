var distance = document.getElementById("distance")
var weight = document.getElementById("weight")
var time = document.getElementById("time")
var button = document.getElementById("calculate")
//Button calculator
var calories = document.getElementById("calories")
button.addEventListener("click", () => {
    var calories_burnt = 1.0386 * Number(distance.value) * Number(weight.value)
    calories.textContent = calories_burnt + " calories🔥"
})
