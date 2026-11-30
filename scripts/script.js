import {
    getPosition,
    getCurrentWeather,
    getForcast
} from "./service.js"

const weatherForm = document.getElementById("weather-form")
const cityInput = document.getElementById("city-input")
const weatherStatus = document.getElementById("weather-status")
const currentWeatherContainer = document.getElementById("current-weather-container")
const forecastContainer = document.getElementById("forecast-container")

const currentWeatherCard = (currentWeather) => {
    const weatherCard = document.createElement("article")
    const city = document.createElement("h2")
    const icon = document.createElement("img")
    const temp = document.createElement("p")
    const desc = document.createElement("p")

    city.textContent = currentWeather.name
    icon.src = `https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`
    temp.textContent = currentWeather.main.temp
    desc.textContent = currentWeather.weather[0].description

    weatherCard.append(city, icon, temp, desc)

    return weatherCard
}

const forecastCard = (forecastItem) => {
    console.log(forecastItem)
}

const renderWeather = async (city) => {
    currentWeatherContainer.innerHTML = ""
    weatherStatus.textContent = "Hämtar väder..."

    try {
        const { lat, lon } = await getPosition(city)

        const currentWeather = await getCurrentWeather(lat, lon)

        const forecasts = await getForcast(lat, lon)

        const weatherCard = currentWeatherCard(currentWeather)

        forecasts.forEach((forecastItem) => {
            forecastCard(forecastItem)
        })

        currentWeatherContainer.append(weatherCard)

        weatherStatus.textContent = ""
    } catch (error) {
        weatherStatus.textContent = `Någonting gick fel, ${error.message}`
    }
}

weatherForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const city = cityInput.value.trim()

    renderWeather(city)
})