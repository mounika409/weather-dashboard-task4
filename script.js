
const API_KEY = "5f6faa9b7d359e36b4b8713b53d4511d";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("weatherResult");

    if (!city) {
        result.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    result.innerHTML = "<p>Loading...</p>";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (data.cod !== 200) {
            result.innerHTML = `<p>${data.message}</p>`;
            return;
        }

        result.innerHTML = `
            <h2>${data.name}</h2>
            <p>🌡 Temperature: ${data.main.temp} °C</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>🌥 Weather: ${data.weather[0].description}</p>
            <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {
        result.innerHTML = "<p>Error fetching weather data.</p>";
        console.error(error);
    }
}
