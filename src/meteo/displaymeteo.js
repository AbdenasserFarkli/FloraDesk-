const location = document.getElementById("weather-location");
const temperature = document.getElementById("weather-temperature");
const precipitation = document.getElementById("weather-precipitation");
const wind = document.getElementById("weather-wind");
const weatherresults= document.getElementById("weather-results")
const advice = document.getElementById("weather-advice");

export function displayWeather(weatherData, city) {

    const current = weatherData.current;

    location.textContent = city;
    temperature.textContent = current.temperature_2m;
    precipitation.textContent = current.precipitation;
    wind.textContent = current.wind_speed_10m;
    weatherresults.hidden=false

}