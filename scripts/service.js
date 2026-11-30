import API_KEY from "./config.js"

const API_URL = "https://api.openweathermap.org/data/2.5"

export const getPosition = async (city) => {
    const response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`)

    if (!response.ok) {
        throw new Error(`Kunde inte hämta position för ${city}, ${response.status}`)
    }

    const position = await response.json()

    return position[0]
}

export const getCurrentWeather = async (lat, lon) => {
    const response = await fetch(`${API_URL}/weather?lat=${lat}&lon=${lon}&units=metric&lang=sv&appid=${API_KEY}`)

    if (!response.ok) {
        throw new Error("Kunde inte hämta väderdata", response.status)
    }

    const currentWeather = await response.json()

    return currentWeather
}

export const getForcast = async (lat, lon) => {
    const response = await fetch(`${API_URL}/forecast?lat=${lat}&lon=${lon}&cnt=6&units=metric&lang=sv&appid=${API_KEY}`)

    if (!response.ok) {
        throw new Error("Kunde inte hämta väderdata", response.status)
    }

    const forecast = await response.json()

    return forecast.list
}