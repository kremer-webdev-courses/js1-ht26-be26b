import {
    getPosition,
    getCurrentWeather,
    getForcast
} from "./service.js"

import {
    renderStatus,
    clearWeather,
    renderCurrentWeather,
    renderForcast
} from "./render.js"
import { loadCity, saveCity } from "./storage.js";

const weatherForm = document.getElementById("weather-form")
const cityInput = document.getElementById("city-input")

const renderWeather = async (city) => {
    clearWeather()
    renderStatus("Hämtar väder...")

    try {
        const { lat, lon } = await getPosition(city)

        const currentWeather = await getCurrentWeather(lat, lon)
        renderCurrentWeather(currentWeather)

        const forecasts = await getForcast(lat, lon)
        renderForcast(forecasts)

        renderStatus("")

        saveCity(currentWeather.name)
    } catch (error) {
        renderStatus(`Någonting gick fel, ${error.message}`)
    }
}

weatherForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const city = cityInput.value.trim()


    renderWeather(city)
})

const lastCity = loadCity()

if (lastCity) {
    cityInput.value = lastCity
    renderWeather(lastCity)
}

