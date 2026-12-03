const location = document.getElementById("weather-location");
const temperature = document.getElementById("weather-temperature");
const precipitation = document.getElementById("weather-precipitation");
const wind = document.getElementById("weather-wind");
const weatherresults= document.getElementById("weather-results")
const advice = document.getElementById("weather-advice");
function getWeatherAdvice(current) {

    if (current.temperature_2m >= 30) {
        return "Vérifiez les besoins en eau de vos plantes.";
    }

    if (current.temperature_2m <= 5) {
        return "Protégez les plantes sensibles au froid.";
    }

    if (current.precipitation >= 2) {
        return "Vérifiez l'humidité du sol avant d'arroser.";
    }

    if (current.wind_speed_10m >= 40) {
        return "Protégez les plantes fragiles du vent.";
    }

    return "Conditions météorologiques favorables aux plantes.";
}

export function displayWeather(weatherData, city) {

    const current = weatherData.current;

    location.textContent = city;
    temperature.textContent = current.temperature_2m;
    precipitation.textContent = current.precipitation;
    wind.textContent = current.wind_speed_10m;
    weatherresults.hidden=false
    advice.textContent=getWeatherAdvice(current)

}