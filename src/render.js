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
    const link = document.createElement("a")

    city.textContent = currentWeather.name
    icon.src = `https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`
    temp.textContent = `${Math.round(currentWeather.main.temp)} °C`
    desc.textContent = currentWeather.weather[0].description
    link.textContent = "Läs mer"
    link.href = `details.html?city=${currentWeather.name}`

    weatherCard.append(city, icon, temp, desc, link)

    return weatherCard
}

const createDetailWeatherCard = (currentWeather) => {
    const detailWeatherCard = document.createElement("article")
    const city = document.createElement("h2")
    const icon = document.createElement("img")
    const temp = document.createElement("p")
    const desc = document.createElement("p")
    const feelsLike = document.createElement("p")
    const minMax = document.createElement("p")
    const humidity = document.createElement("p")
    const wind = document.createElement("p")
    const pressure = document.createElement("p")
    const sunrise = document.createElement("p")
    const sunset = document.createElement("p")
    const details = document.createElement("div")

    const formatTime = (timestamp) => new Date(timestamp * 1000).toLocaleTimeString("sv-SE", { hour: "2-digit", minute: "2-digit" })

    city.textContent = currentWeather.name
    icon.src = `https://openweathermap.org/img/wn/${currentWeather.weather[0].icon}@2x.png`
    temp.textContent = `${Math.round(currentWeather.main.temp)} °C`
    desc.textContent = currentWeather.weather[0].description
    feelsLike.textContent = `Känns som: ${Math.round(currentWeather.main.feels_like)} °C`
    minMax.textContent = `Min/max: ${Math.round(currentWeather.main.temp_min)} °C / ${Math.round(currentWeather.main.temp_max)} °C`
    humidity.textContent = `Luftfuktighet: ${currentWeather.main.humidity} %`
    wind.textContent = `Vind: ${Math.round(currentWeather.wind.speed)} m/s`
    pressure.textContent = `Lufttryck: ${currentWeather.main.pressure} hPa`
    sunrise.textContent = `Soluppgång: ${formatTime(currentWeather.sys.sunrise)}`
    sunset.textContent = `Solnedgång: ${formatTime(currentWeather.sys.sunset)}`

    details.append(feelsLike, minMax, humidity, wind, pressure, sunrise, sunset)
    detailWeatherCard.append(city, icon, temp, desc, details)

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


