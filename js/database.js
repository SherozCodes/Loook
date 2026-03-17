let users = window.localStorage.getItem("users")
let foods = window.localStorage.getItem("foods")
let orders = window.localStorage.getItem("orders")


users = JSON.parse(users) || [
    { userId: 1, userName: "Temur", contact: "+998904040546" },
    { userId: 2, userName: "Kamron", contact: "+998904040540" },
    { userId: 3, userName: "Sheroz", contact: "+998904040544" },
    { userId: 4, userName: "Humoyun", contact: "+998904040545" },
    { userId: 5, userName: "Al-Iskender", contact: "+998904040599" },
]

foods = JSON.parse(foods) || [
    { foodId: 1, foodName: "cola", foodImg: "./img/cola.jpeg" },
    { foodId: 2, foodName: "burger cheesea", foodImg: "./img/burger_cheese.jpeg" },
    { foodId: 3, foodName: "chicken togora", foodImg: "./img/chicken_togora.jpeg" },
    { foodId: 4, foodName: "chicken wings", foodImg: "./img/chicken_wings.jpeg" },
    { foodId: 5, foodName: "combo", foodImg: "./img/combo.jpeg" },
    { foodId: 6, foodName: "fanta", foodImg: "./img/fanta.jpeg" },
    { foodId: 7, foodName: "spinner", foodImg: "./img/spinner.jpeg" },
]

orders = JSON.parse(orders) || [
    { userId: 1, foodId: 2, count: 1 },
    { userId: 3, foodId: 1, count: 2 },
    { userId: 2, foodId: 7, count: 4 },
    { userId: 5, foodId: 4, count: 3 },
]