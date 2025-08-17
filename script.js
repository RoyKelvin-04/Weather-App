// weather.js

let currentTempCelsius = null;
let isCelsius = true;

export function toggleTemperature() {
  const tempElement = document.getElementById("temperature");

  if (currentTempCelsius === null) {
    tempElement.innerText = "--";
    return;
  }

  if (isCelsius) {
    // Convert to Fahrenheit
    let fahrenheit = (currentTempCelsius * 9/5) + 32;
    tempElement.innerText = `${fahrenheit.toFixed(1)}°F`;
    document.querySelector(".toggle-btn").innerText = "Switch to °C";
    isCelsius = false;
  } else {
    // Switch back to Celsius
    tempElement.innerText = `${currentTempCelsius.toFixed(1)}°C`;
    document.querySelector(".toggle-btn").innerText = "Switch to °F";
    isCelsius = true;
  }
}

// Example function to set temperature when you fetch from API
export function setTemperature(temp) {
  currentTempCelsius = temp;
  document.getElementById("temperature").innerText = `${temp.toFixed(1)}°C`;
  isCelsius = true;
  document.querySelector(".toggle-btn").innerText = "Switch to °F";
}
