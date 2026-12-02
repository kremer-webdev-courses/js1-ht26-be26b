const currentWeatherContainer = document.getElementById("current-weather-container")
const detailWeatherContainer = document.getElementById("detail-weather-container")
const forecastContainer = document.getElementById("forecast-container")
const weatherStatus = document.getElementById("weather-status")

export const renderStatus = (message) => {
    weatherStatus.textContent = message
}

export const clearWeather = () => {
    currentWeatherContainer.innerHTML = ""
    forecastContainer.innerHTML = ""
}

const createCurrentWeatherCard = (currentWeather) => {
    const weatherCard = document.createElement("article")
    const city = document.createElement("h2")
    const icon = document.createElement("img")
    const temp = document.createElement("p")
    const desc = document.createElement("p")

    city.textContent = currentWeather.name
    icon.src = `https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`
    temp.textContent = `${Math.round(currentWeather.main.temp)} °C`
    desc.textContent = currentWeather.weather[0].description

    weatherCard.append(city, icon, temp, desc)

    return weatherCard
}

const createDetailWeatherCard = (currentWeather) => {
    const detailWeatherCard = document.createElement("article")
    const city = document.createElement("h2")
    const icon = document.createElement("img")
    const temp = document.createElement("p")
    const desc = document.createElement("p")

    city.textContent = currentWeather.name
    icon.src = `https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`
    temp.textContent = `${Math.round(currentWeather.main.temp)} °C`
    desc.textContent = currentWeather.weather[0].description

    weatherCard.append(city, icon, temp, desc)

    return detailWeatherCard
}

export const createForecastCard = (forecastItem) => {
    const forecastCard = document.createElement("article")
    const date = document.createElement("h3")
    const icon = document.createElement("img")
    const temp = document.createElement("p")
    const desc = document.createElement("p")

    date.textContent = forecastItem.dt_txt
    icon.src = `https://openweathermap.org/img/wn/${forecastItem.weather[0].icon}@2x.png`
    temp.textContent = `${Math.round(forecastItem.main.temp)} °C`
    desc.textContent = forecastItem.weather[0].description

    forecastCard.append(date, icon, temp, desc)

    return forecastCard
}

export const renderCurrentWeather = (currentWeather) => {
    const weatherCard = createCurrentWeatherCard(currentWeather)

    currentWeatherContainer.append(weatherCard)
}

export const renderDetails = (currentWeather) => {
    const detailWeatherCard = createDetailWeatherCard(currentWeather)

    detailWeatherContainer.append(detailWeatherCard)
}

export const renderForcast = (forecasts) => {
    const middayForecasts = forecasts.filter(forecastItem => forecastItem.dt_txt.includes("12:00:00"))

    middayForecasts.forEach((forecastItem) => {
        forecastContainer.append(createForecastCard(forecastItem))
    })
}


