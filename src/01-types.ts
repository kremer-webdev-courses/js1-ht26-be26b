//! === 1. Types ===
let city: string = "Malmö"
const temp = 8

console.log(city, temp)

//! 2. Arrayer
let cities: string[] = ["Malmö", "Stockholm", "Örebro"]

cities.push("Uppsala")

//! Object och type

export type Coffee = {
    title: string,
    price: number,
    hasMilk?: boolean
}

const latte: Coffee = {
    title: "latte",
    price: 45,
    hasMilk: true
}

console.log(latte.title)

//! Union
type Status = "idle" | "loading" | "success" | "error"

let status: Status = "idle"

status = "loading"

console.log(status)