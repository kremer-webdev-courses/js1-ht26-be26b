export const loadCity = () => {
    return sessionStorage.getItem("lastCity")
}

export const saveCity = (city) => {
    return sessionStorage.setItem("lastCity", city)
}