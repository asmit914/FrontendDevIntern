function getWeatherInfo(code) {

    if (code === 0) {
        return { condition: "Clear Sky", icon: "☀️" };
    }
    else if (code === 1 || code === 2) {
        return { condition: "Partly Cloudy", icon: "🌤️" };
    }
    else if (code === 3) {
        return { condition: "Cloudy", icon: "☁️" };
    }
    else if (code >= 45 && code <= 48) {
        return { condition: "Foggy", icon: "🌫️" };
    }
    else if (code >= 51 && code <= 67) {
        return { condition: "Rainy", icon: "🌧️" };
    }
    else if (code >= 71 && code <= 77) {
        return { condition: "Snowy", icon: "❄️" };
    }
    else if (code >= 80 && code <= 82) {
        return { condition: "Rain Showers", icon: "🌦️" };
    }
    else if (code >= 95) {
        return { condition: "Thunderstorm", icon: "⛈️" };
    }
    else {
        return { condition: "Unknown", icon: "🌡️" };
    }
}


async function searchWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const error = document.getElementById("errorMessage");

    error.innerText = "";

    if (city === "") {
        error.innerText = "Please enter a city name!";
        return;
    }

    try {

           const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to search city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=3`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to get weather information.");
        }

        const weatherData = await weatherResponse.json();

        displayWeather(location, weatherData);

        displayForecast(weatherData.daily);

    }
    catch (err) {

        error.innerText = err.message;

        document.getElementById("weatherCard").style.display = "none";

        document.getElementById("forecastContainer").innerHTML = "";

    }
}

function displayWeather(location, data) {

    const current = data.current;

    const weather = getWeatherInfo(current.weather_code);

    document.getElementById("weatherCard").style.display = "block";

    document.getElementById("cityName").innerText =
        location.name + ", " + location.country;

    document.getElementById("temperature").innerText =
        current.temperature_2m + "°C";

    document.getElementById("condition").innerText =
        weather.condition;

    document.getElementById("weatherIcon").innerText =
        weather.icon;

    document.getElementById("humidity").innerText =
        current.relative_humidity_2m + "%";

    document.getElementById("wind").innerText =
        current.wind_speed_10m + " km/h";

    changeBackground(current.weather_code);
}

function changeBackground(code) {

    if (code === 0) {
        document.body.style.background =
            "linear-gradient(135deg, #f6d365, #fda085)";
    }
    else if (code >= 51 && code <= 82) {
        document.body.style.background =
            "linear-gradient(135deg, #667db6, #485563)";
    }
    else {
        document.body.style.background =
            "linear-gradient(135deg, #74ebd5, #9face6)";
    }
}

function displayForecast(daily) {

    const container = document.getElementById("forecastContainer");

    container.innerHTML = "";

    for (let i = 0; i < daily.time.length; i++) {

        const weather = getWeatherInfo(daily.weather_code[i]);

        const date = new Date(daily.time[i] + "T00:00:00");

        const day = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${day}</h3>

            <div class="icon">${weather.icon}</div>

            <p>${weather.condition}</p>

            <p>Max: ${daily.temperature_2m_max[i]}°C</p>

            <p>Min: ${daily.temperature_2m_min[i]}°C</p>
        `;

        container.appendChild(card);
    }
}


document.getElementById("cityInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchWeather();
    }

});