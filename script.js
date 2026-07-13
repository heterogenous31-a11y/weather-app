const apiKey = "c1c96ed1b6a3ee5e233e55c14ec4cb72";

const cityElement = document.querySelector(".city");
const tempElement = document.querySelector(".temp");
const conditionElement = document.querySelector(".condition");

const humidityElement =
document.querySelector(".details .col:first-child p");

const windElement =
document.querySelector(".details .col:last-child p");

const button = document.getElementById("searchBtn");

async function getWeather(city = "Faizabad") {

    const url = 
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found");
            return;
        }

        cityElement.innerHTML = data.name;
        tempElement.innerHTML =
            Math.round(data.main.temp) + "°C";

        conditionElement.innerHTML =
            data.weather[0].main;

        humidityElement.innerHTML =
            data.main.humidity + "%";

        windElement.innerHTML =
            data.wind.speed + " km/h";

    } catch (error) {
        console.log(error);
        alert("Something went wrong");
    }
}

button.addEventListener("click", () => {
    const city = prompt("Enter city name:");

    if (city) {
        getWeather(city);
    }
});

getWeather();