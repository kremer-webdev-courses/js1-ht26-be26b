//! 1. Parametrar

const coffee: string = "☕️"

const addMilk = (coffee: string): string => {
    return coffee + "🥛"
}

const coffeeMilk = addMilk(coffee)

console.log(coffeeMilk)

const logCoffee = (coffee: string): void => {
    console.log(coffee)
}

logCoffee(coffee)

//! 2. Object & parametrar

type Coffee = {
    title: string,
    price: number,
    hasMilk?: boolean
}

const describeCoffee = (coffee: Coffee) => {
    console.log(coffee.title)
}