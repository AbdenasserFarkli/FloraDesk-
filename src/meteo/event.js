import { valaderinput } from "../validation.js";
import { geoapi, gettepeteratur } from "../api/meteo.js";
import { displayWeather } from "./displaymeteo.js";

const btn = document.getElementById("weather-search-btn")

export function validinputmeto() {
    document.getElementById("weather-city").addEventListener("input", (e) => {
        if (valaderinput(document.getElementById("weather-city").value)) {
            btn.style.backgroundColor = "#286348"
            btn.disabled = false;
            


        } else {
            const weatherresults= document.getElementById("weather-results")
            weatherresults.hidden=true
            btn.disabled = true
            btn.style.backgroundColor = "gray"

        }

    })
}
let data;

export function getdat() {
    btn.addEventListener("click", async (e) => {
        e.preventDefault()



        try {
            data = await geoapi(document.getElementById("weather-city").value)
            if (data.results == undefined) {

                document.getElementById("error-weather").textContent = "Ville introuvable"
                document.getElementById("error-weather").style.color = "red"
                return



            }
            document.getElementById("error-weather").textContent = ""
            const weatherData = await gettepeteratur(data.results[0].latitude, data.results[0].longitude);
            displayWeather(weatherData,document.getElementById("weather-city").value)
            






        } catch (error) {
            alert("Impossible de charger les plantes.");



        }

    })
}
