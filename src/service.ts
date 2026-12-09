import type { CurrentWeather, ForecastItem, Position } from "./type.ts";

const API_KEY = import.meta.env.VITE_API_KEY

const API_URL = "https://api.openweathermap.org/data/2.5"

export const getPosition = async (city: string): Promise<Position> => {
    const response = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`)

    if (!response.ok) {
        throw new Error(`kunde inte hämta position för ${city}, ${response.status}`)
    }

    const position: Position[] = await response.json()

    if (position.length === 0) {
        throw new Error(`det finns ingen position att hämta för ${city}`)
    }

    return position[0]
}

export const getCurrentWeather = async (lat: number, lon: number): Promise<CurrentWeather> => {
    const response = await fetch(`${API_URL}/weather?lat=${lat}&lon=${lon}&units=metric&lang=sv&appid=${API_KEY}`)

    if (!response.ok) {
        throw new Error(`kunde inte hämta väderdata ${response.status}`)
    }

    const currentWeather: CurrentWeather = await response.json()

    return currentWeather
}

export const getForcast = async (lat: number, lon: number): Promise<ForecastItem[]> => {
    const response = await fetch(`${API_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&lang=sv&appid=${API_KEY}`)

    if (!response.ok) {
        throw new Error(`kunde inte hämta väderdata ${response.status}`)
    }

    const forecast: { list: ForecastItem[] } = await response.json()

    return forecast.list
}