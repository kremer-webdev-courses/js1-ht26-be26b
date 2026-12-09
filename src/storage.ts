export const loadCity = () => {
    return sessionStorage.getItem("lastCity")
}

export const saveCity = (city: string) => {
    return sessionStorage.setItem("lastCity", city)
}