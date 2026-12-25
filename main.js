let searchInput = document.getElementById("searchInput")
let renderYears = document.getElementById("renderYears")
let renderPrice = document.getElementById("renderPrice")
let searchSent = document.getElementById("searchSent")
let users = document.getElementById("users")

async function getUsers() {
    users.innerHTML = "<h2>Loading...</h2>"

    let response = await fetch("https://fakestoreapi.com/products")
    let data = await response.json()
    users.innerHTML = ""
    console.log(data);

    searchInput.addEventListener("input", (e) => {
        let searchData = data.filter((item) => {
            return item.title.toLowerCase().includes(e.target.value.toLowerCase())
        })
        renderUsers(searchData)
    })

    renderYears.addEventListener("change", (e) => {
        let filtered = data.filter((item) => {
            if (e.target.value === "4-") return item.rating.rate < 4;
            if (e.target.value === "4+") return item.rating.rate >= 4;
            return true;
        });

        renderUsers(filtered);
    });

    renderUsers(data)

    renderPrice.addEventListener("change", (e) => {
        let filtered = data.filter((item) => {
            if (e.target.value === "0-100$") return item.price <= 100
            if (e.target.value === "100-1000$") return item.price > 100
            return true
        })

        renderUsers(filtered)
    })
}

function renderUsers(data) {
    users.innerHTML = ""
    data.forEach((item) => {
        users.innerHTML += `
            <div>
                <img width="200" src="${item.image}" alt="">
                <h3>${item.title}</h3>
                <p>${item.rating.rate}</p>
                <p>${item.price}$</p>
            </div>
        `
    })
}

getUsers()