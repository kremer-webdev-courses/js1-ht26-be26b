import { renderDetails, renderStatus } from "./render.js";
import { getCurrentWeather, getPosition } from "./service.js";

const showDetails = () => {

    if (!city) {
        renderStatus("Ingen stad är vald")
    }

    renderStatus("Laddar aktuellt väder...")

    try {
        const { lat, lon } = getPosition(city)

        const currentWeather = getCurrentWeather(lat, lon)
        renderDetails(currentWeather)

        renderStatus("")
    } catch (error) {
        renderStatus(`Någonting gick fel, ${error.message}`)
    }

}

showDetails()