document.getElementById("myButton").onclick = function () {
  // Get the temperature input
  let temp = document.getElementById("temperature").value;
  let result = document.getElementById("result");

  // Get the radio buttons
  let toFahrenheit = document.getElementById("celsius-fahrenheit").checked;
  let toCelsius = document.getElementById("Fahrenheit-Celsius").checked;

  // Check if input is empty
  if (temp === "") {
    result.textContent = "❗ Please enter a temperature.";
    return;
  }

  // Convert string input to a number
  temp = parseFloat(temp);

  // Perform conversion
  if (toFahrenheit) {
    let fahrenheit = (temp * 9/5) + 32;
    result.textContent = `${temp}°C = ${fahrenheit.toFixed(2)}°F`;
  } else if (toCelsius) {
    let celsius = (temp - 32) * 5/9;
    result.textContent = `${temp}°F = ${celsius.toFixed(2)}°C`;
  } else {
    result.textContent = "❗ Please select a conversion type.";
  }
};


let fruits = ["apple", "orange", "banana"];
fruits[3] = "coconut";
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

console.log(fruits.pop())
console.log(fruits.push());
let numofFruits = fruits.length;
console.log(numofFruits);

fruits = fruits.sort().reverse();
console.log(fruits);

let names = ["olamide", "ogunjobi", "emmanuel"];
let age = ["18", "19", "20"];
result = [...names, ...age];
console.log(result);



function openFridge(...ages){
    console.log(...ages);
}

const age1 = 19;
const age2 = 50;
const age3 = 53;
const age4 = 16;



openFridge(age1, age2, age3, age4);

function add(x, y){
    return x+y;
}
sum = add(2, 3);
console.log(sum);