const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const errorElement = document.getElementById("error");

/**
 * Retorna um emoji baseado no código WMO
 */
function getWeatherIcon(wmoCode) {
  const icons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",
    45: "🌫️",
    48: "🌫️",
    51: "🌦️",
    61: "🌧️",
    63: "🌧️",
    65: "🌧️",
    71: "❄️",
    80: "🌦️",
    95: "⛈️"
  };

  return icons[wmoCode] || "🌡️";
}

/**
 * Busca latitude e longitude da cidade
 */
async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=pt&format=json`;

  const response = await fetch(url);
  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    throw new Error("Cidade não encontrada.");
  }

  return data.results[0];
}

/**
 * Busca clima atual com latitude e longitude
 */
async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

  const response = await fetch(url);
  const data = await response.json();

  return data.current_weather;
}

/**
 * Atualiza a interface
 */
function renderWeather(cityName, country, weather) {
  const icon = getWeatherIcon(weather.weathercode);

  weatherResult.innerHTML = `
    <h2>${cityName}, ${country}</h2>
    <div class="icon">${icon}</div>
    <div class="temp">${weather.temperature}°C</div>
    <p>Vento: ${weather.windspeed} km/h</p>
  `;

  weatherResult.classList.remove("hidden");
  errorElement.classList.add("hidden");
}

/**
 * Fluxo principal
 */
async function handleSearch() {
  const city = cityInput.value.trim();

  if (!city) {
    errorElement.textContent = "Digite o nome de uma cidade.";
    errorElement.classList.remove("hidden");
    return;
  }

  try {
    weatherResult.classList.add("hidden");

    const location = await getCoordinates(city);
    const weather = await getWeather(location.latitude, location.longitude);

    renderWeather(location.name, location.country, weather);

  } catch (error) {
    errorElement.textContent = error.message;
    errorElement.classList.remove("hidden");
  }
}

searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    handleSearch();
  }
});
