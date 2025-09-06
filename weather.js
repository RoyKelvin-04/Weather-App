import { displayError } from './errorDisplay.js'; 
import { getImage } from './picture.js'; 

let showDisplayError = false; // track if image is shown 

// must match your toggle script
let currentTemp = null; // store Celsius 
let isCelsius = false; // default start in Fahrenheit mode 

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

// --- ICON MAPPING ---
function getWeatherIcon(iconName) {
    const iconMap = {
        'clear-day': '01d',
        'clear-night': '01n',
        'partly-cloudy-day': '02d',
        'partly-cloudy-night': '02n',
        'cloudy': '03d',
        'rain': '09d',
        'showers-day': '09d',
        'showers-night': '09n',
        'thunderstorm': '11d',
        'snow': '13d',
        'fog': '50d',
        'wind': '50d'
    };

    const code = iconMap[iconName] || '01d'; // fallback to clear day
    return `https://openweathermap.org/img/wn/${code}@2x.png`;
}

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

            // --- CURRENT WEATHER ICON ---
            const weatherIconEl = document.querySelector('#weatherIcon');
            const iconUrl = getWeatherIcon(data.currentConditions.icon);
            weatherIconEl.src = iconUrl;
            weatherIconEl.alt = data.currentConditions.conditions;

            const forecastContainer = document.querySelector('#forecast'); 
            forecastContainer.innerHTML = ''; // Clear previous forecasts 

            // limit to 7 days
            data.days.slice(0, 7).forEach(day => { 
                const dayElement = document.createElement('div'); 
                dayElement.classList.add('forecast-day'); 

                // convert forecast temps too 
                const maxC = (day.tempmax - 32) * 5/9; 
                const minC = (day.tempmin - 32) * 5/9; 

                // format date
                const date = new Date(day.datetime);
                const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
                const formattedDate = date.toLocaleDateString('en-US', options).replace(',', '');

                // --- FORECAST ICON ---
                const dayIconUrl = getWeatherIcon(day.icon);

                dayElement.innerHTML = `
                    <h3>${formattedDate}</h3>
                    <img src="${dayIconUrl}" alt="${day.conditions}" width="50">
                    <p>Max Temperatue: ${maxC.toFixed(1)}°C</p>
                    <p>Min Temperature: ${minC.toFixed(1)}°C</p>
                    <p>Conditions: ${day.conditions}</p>
                `; 
                forecastContainer.appendChild(dayElement); 
            }); 

        } else { 
            displayError('Please enter a valid location.'); 
            showDisplayError = true; 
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
