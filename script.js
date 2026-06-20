const dateElement = document.getElementById("date");
const cityElement = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const temperatureElement = document.querySelector(".temperature");
const iconElement = document.querySelector(".weather-icon");
const conditionElement = document.querySelector(".condition");

const humidityElement = document.querySelectorAll(".detail p")[0];
const windElement = document.querySelectorAll(".detail p")[1];
const pressureElement = document.querySelectorAll(".detail p")[2];

const hourlyForecast = document.getElementById("hourlyForecast");
const weeklyForecast = document.getElementById("weeklyForecast");

const API_KEY = "195eb346b684327e4dcca88c63662a3a";

const today = new Date();

dateElement.textContent = today.toLocaleDateString("uk-UA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

async function getWeather(city) {
    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=ua`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Місто не знайдено");
        }

        const data = await response.json();

        cityElement.textContent =
            city.charAt(0).toUpperCase() + city.slice(1);

        temperatureElement.textContent =
            Math.round(data.main.temp) + "°C";

        conditionElement.textContent =
            data.weather[0].description;

        humidityElement.textContent =
            data.main.humidity + "%";

        windElement.textContent =
            data.wind.speed + " м/с";

        pressureElement.textContent =
            data.main.pressure + " hPa";

        switch (data.weather[0].main) {
            case "Clear":
                iconElement.textContent = "☀️";
                break;

            case "Clouds":
                iconElement.textContent = "☁️";
                break;

            case "Rain":
            case "Drizzle":
                iconElement.textContent = "🌧️";
                break;

            case "Thunderstorm":
                iconElement.textContent = "⛈️";
                break;

            case "Snow":
                iconElement.textContent = "❄️";
                break;

            default:
                iconElement.textContent = "🌤️";
        }

    } catch (error) {
        alert(error.message);
    }
}

async function getHourlyForecast(city) {
    try {

        const url =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ua`;

        const response = await fetch(url);
        const data = await response.json();

        hourlyForecast.innerHTML = "";

        data.list.slice(0, 8).forEach(hour => {

            const time = hour.dt_txt.split(" ")[1].slice(0, 5);

            let icon = "☁️";

            switch (hour.weather[0].main) {
                case "Clear":
                    icon = "☀️";
                    break;
                case "Clouds":
                    icon = "☁️";
                    break;
                case "Rain":
                case "Drizzle":
                    icon = "🌧️";
                    break;
                case "Thunderstorm":
                    icon = "⛈️";
                    break;
                case "Snow":
                    icon = "❄️";
                    break;
            }

            hourlyForecast.innerHTML += `
                <div class="hour-card">
                    <div class="hour-time">${time}</div>
                    <div class="hour-icon">${icon}</div>
                    <div class="hour-temp">${Math.round(hour.main.temp)}°C</div>
                </div>
            `;
        });

    } catch (error) {
        console.error(error);
    }
}

async function getForecast(city) {
    try {

        const url =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=ua`;

        const response = await fetch(url);
        const data = await response.json();

        weeklyForecast.innerHTML = "";

        const days = {};

        data.list.forEach(item => {
            const date = item.dt_txt.split(" ")[0];

            if (!days[date]) {
                days[date] = item;
            }
        });

        Object.values(days)
            .slice(0, 7)
            .forEach(day => {

                const temp = Math.round(day.main.temp);

                const dayName = new Date(day.dt_txt)
                    .toLocaleDateString("uk-UA", {
                        weekday: "long"
                    });

                let icon = "☁️";

                switch (day.weather[0].main) {
                    case "Clear":
                        icon = "☀️";
                        break;
                    case "Clouds":
                        icon = "☁️";
                        break;
                    case "Rain":
                    case "Drizzle":
                        icon = "🌧️";
                        break;
                    case "Thunderstorm":
                        icon = "⛈️";
                        break;
                    case "Snow":
                        icon = "❄️";
                        break;
                }

                weeklyForecast.innerHTML += `
                    <div class="day-card">
                        <div class="day-left">
                            <div class="day-icon">${icon}</div>
                            <div class="day-name">${dayName}</div>
                        </div>
                        <div class="day-temp">${temp}°C</div>
                    </div>
                `;
            });

    } catch (error) {
        console.error(error);
    }
}

function loadCity(city) {
    getWeather(city);
    getHourlyForecast(city);
    getForecast(city);
}

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city) {
        loadCity(city);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();

        if (city) {
            loadCity(city);
        }
    }
});

loadCity("Київ");