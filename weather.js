import { displayError } from './errorDisplay.js';
import { getImage } from './picture.js';

// must match your toggle script
let currentTemp = null;  // store Celsius
let isCelsius = false;   // default start in Fahrenheit mode

export function setTemperature(tempCelsius) {
    currentTemp = tempCelsius;
    updateTemperatureDisplay();
}

function updateTemperatureDisplay() {
    const temperatureEl = document.querySelector('#temperature');
    const toggleBtn = document.querySelector('#toggleBtn');

    if (currentTemp === null) {
        temperatureEl.textContent = '--°F';
        toggleBtn.disabled = true;
        return;
    }
    toggleBtn.disabled = false;

    if (isCelsius) {
        temperatureEl.textContent = `${currentTemp.toFixed(1)}°C`;
        toggleBtn.textContent = "Switch to °F";
    } else {
        let fahrenheit = (currentTemp * 9/5) + 32;
        temperatureEl.textContent = `${fahrenheit.toFixed(1)}°F`;
        toggleBtn.textContent = "Switch to °C";
    }
}

// Toggle button event
document.querySelector('#toggleBtn').addEventListener('click', () => {
    if (currentTemp !== null) {
        isCelsius = !isCelsius;
        updateTemperatureDisplay();
    }
});

const API_KEY = '8YYENRVU7U6B9RMGRZLWG8HDU';

async function getWeather(location) {
    const URL = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/?key=${API_KEY}`;

    try {
        const response = await fetch(URL);
        if (response.ok) {
            const data = await response.json();
            console.log(data);

            // store the base temp in Celsius (Visual Crossing API gives Fahrenheit by default!)
            const tempC = (data.currentConditions.temp - 32) * 5/9;
            setTemperature(tempC);

            document.querySelector('#humidity').textContent = data.currentConditions.humidity + '%';
            document.querySelector('#uvIndex').textContent = data.currentConditions.uvindex;
            document.querySelector('#windStatus').textContent = data.currentConditions.windspeed + ' km/h';
            document.querySelector('#visibility').textContent = data.currentConditions.visibility + ' km';
            document.querySelector('#sunrise').textContent = data.currentConditions.sunrise;
            document.querySelector('#sunset').textContent = data.currentConditions.sunset;
            document.querySelector('#pressure').textContent = data.currentConditions.pressure + ' hPa';

            const forecastContainer = document.querySelector('#forecast');
            forecastContainer.innerHTML = ''; // Clear previous forecasts

            data.days.forEach(day => {
                const dayElement = document.createElement('div');
                dayElement.classList.add('forecast-day');

                // convert forecast temps too
                const maxC = (day.tempmax - 32) * 5/9;
                const minC = (day.tempmin - 32) * 5/9;

                dayElement.innerHTML = `
                    <h3>${day.datetime}</h3>
                    <p>Max: ${maxC.toFixed(1)}°C</p>
                    <p>Min: ${minC.toFixed(1)}°C</p>
                    <p>Conditions: ${day.conditions}</p>
                `;
                forecastContainer.appendChild(dayElement);
            });

        } else {
            displayError('Please enter a valid location.');
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

document.querySelector('.searchBtn').addEventListener('click', () => {
    const locationInput = document.querySelector('#locationInput').value;
    if (!locationInput) {
        displayError('Please enter a location.');
    } else {
        getWeather(locationInput);
        getImage(locationInput); // Fetch image based on location
    }
});
