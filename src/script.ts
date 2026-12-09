import {
    getPosition,
    getCurrentWeather,
    getForcast
} from "./service.ts"

import {
    renderStatus,
    clearWeather,
    renderCurrentWeather,
    renderForcast
} from "./render.ts"
import { loadCity, saveCity } from "./storage.ts"

const weatherForm = document.getElementById("weather-form")
const cityInput = document.getElementById("city-input")

if (!weatherForm || !(cityInput instanceof HTMLInputElement)) {
    throw new Error("Saknas formulär och/eller input")
}

const renderWeather = async (city: string) => {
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
        if (error instanceof Error) {
            renderStatus(`Någonting gick fel, ${error.message}`)
        }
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

