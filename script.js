console.log("JavaScript is working!");

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const date = document.getElementById("date");
const weatherIcon = document.getElementById("weatherIcon");

// Search button
searchBtn.addEventListener("click", function () {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    getWeather(city);

});

// Press Enter
cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        getWeather(cityInput.value.trim());
    }

});

async function getWeather(city) {

    const apiKey = "549f9f00ff51faf9a70363f302e506fb";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert("City not found.");
            return;
        }

        // Weather information
        cityName.textContent = `📍 ${data.name}, ${data.sys.country}`;

        temperature.textContent = `${Math.round(data.main.temp)}°C`;

        feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

        description.textContent =
            data.weather[0].description.charAt(0).toUpperCase() +
            data.weather[0].description.slice(1);

        humidity.textContent = `${data.main.humidity}%`;

        wind.textContent = `${Math.round(data.wind.speed)} m/s`;

        const today = new Date();

        date.textContent = today.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

        const weatherMain = data.weather[0].main;

        switch (weatherMain) {

            case "Clear":
                document.body.style.backgroundImage = "url('images/clear.jpg')";
                weatherIcon.className = "fa-solid fa-sun";
                weatherIcon.style.color = "#FFD43B";
                break;

            case "Clouds":
                document.body.style.backgroundImage = "url('images/clouds.jpg')";
                weatherIcon.className = "fa-solid fa-cloud";
                weatherIcon.style.color = "#B0BEC5";
                break;

            case "Rain":
                document.body.style.backgroundImage = "url('images/rain.jpg')";
                weatherIcon.className = "fa-solid fa-cloud-rain";
                weatherIcon.style.color = "#42A5F5";
                break;

            case "Snow":
                document.body.style.backgroundImage = "url('images/snow.jpg')";
                weatherIcon.className = "fa-regular fa-snowflake";
                weatherIcon.style.color = "#81D4FA";
                break;

            case "Mist":
                document.body.style.backgroundImage = "url('images/mist.jpg')";
                weatherIcon.className = "fa-solid fa-smog";
                weatherIcon.style.color = "#90A4AE";
                break;

            case "Thunderstorm":
                document.body.style.backgroundImage = "url('images/thunderstorm.jpg')";
                weatherIcon.className = "fa-solid fa-bolt";
                weatherIcon.style.color = "#FFC107";
                break;

            default:
                document.body.style.backgroundImage = "";
                weatherIcon.className = "fa-solid fa-cloud";
                weatherIcon.style.color = "#78909C";
        }

    } catch (error) {

        alert("Something went wrong.");
        console.error(error);

    }

}
