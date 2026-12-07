import { renderDetails, renderStatus } from "./render.js";
import { getCurrentWeather, getPosition } from "./service.js";

const params = new URLSearchParams(window.location.search)
const city = params.get("city")

const showDetails = async () => {

    if (!city) {
        renderStatus("Ingen stad är vald")
    }

    renderStatus("Laddar aktuellt väder...")

    try {
        const { lat, lon } = await getPosition(city)

        const currentWeather = await getCurrentWeather(lat, lon)
        renderDetails(currentWeather)

        renderStatus("")
    } catch (error) {
        renderStatus(`Någonting gick fel, ${error.message}`)
    }

}

showDetails()