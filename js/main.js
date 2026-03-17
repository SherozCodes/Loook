let customersList = document.querySelector(".customers-list"),
    foodsSelect = document.querySelector("#foodsSelect"),
    ordersList = document.querySelector(".orders-list"),
    clientId = document.querySelector("#clientId"),
    customerName = document.querySelector(".customer-name"),
    userAdd = document.querySelector("#userAdd"),
    usernameInput = document.querySelector("#usernameInput"),
    telephoneInput = document.querySelector("#telephoneInput"),
    foodsForm = document.querySelector("#foodsForm"),
    foodsCount = document.querySelector("#foodsCount");



let renderUser = () => {
    customersList.innerHTML = null


    for (const user of users) {
        let [li, span, a] = createElement("li", "span", "a")
        li.classList.add("customer-item")
        span.classList.add("customer-name")
        a.classList.add("customer-phone")
        a.setAttribute("href", `tel${user.contact}`)
        span.textContent = user.userName
        a.textContent = user.contact

        li.append(span, a)
        customersList.append(li)

        li.addEventListener("click", () => {
            renderOrders(user.userId, user.userName)
        })


    }
}


let renderFoods = () => {
    for (const food of foods) {
        let [option] = createElement("option")
        option.value = food.foodId
        option.textContent = food.foodName
        foodsSelect.append(option)
    }

    window.localStorage.setItem("foods", JSON.stringify(foods))
}

let renderOrders = (userId, userName) => {
    ordersList.innerHTML = null
    clientId.textContent = userId
    customerName.textContent = userName

    for (const order of orders) {
        if (!(order.userId == userId)) continue
        const food = foods.find(el => el.foodId == order.foodId)

        const [li, img, div, span1, span2] = createElement("li", "img", "div", "span", "span")
        li.classList.add("order-item")
        span1.classList.add("order-name")
        span2.classList.add("order-count")
        span1.textContent = food.foodName
        span2.textContent = order.count
        img.setAttribute("src", food.foodImg)
        div.append(span1, span2)
        li.append(img, div)
        ordersList.append(li)



    }
}

let addUsers = (evt) => {
    evt.preventDefault()

    let userName = usernameInput.value
    let contact = telephoneInput.value

    if (!userName || userName.length >= 30) {
        alert("Invalit userName")
    }

    if (contact.length > 14) {
        alert("Invalit contact")
    }

    let newUser = {
        userId: users.length ? users[users.length - 1].userId + 1 : 1,
        userName,
        contact,
    }


    users.push(newUser)
    window.localStorage.setItem("users", JSON.stringify(users))
    renderUser()


}


userAdd.addEventListener("submit", addUsers)


let addOrders = () => {


    const foodId = foodsSelect.value.trim()
    const count = foodsCount.value.trim()
    const userId = clientId.textContent.trim()

    let order = orders.find(el => el.foodId == foodId && el.userId == userId)

    if (!count || +count > 10 || !userId) return


    if (order) {
        order.count = +count + +order.count
    } else {
        order = {
            foodId,
            userId,
            count,
        }

        orders.push(order)
    }

    renderOrders(userId)

    window.localStorage.setItem("orders", JSON.stringify(orders))
}


foodsForm.addEventListener("submit", (e) => {
    e.preventDefault()
    addOrders()
})





renderUser()
renderFoods()
