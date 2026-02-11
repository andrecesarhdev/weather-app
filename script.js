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
    95: "⛈️",
  };

  return icons[wmoCode] || "🌡️";
}

/**
 * Busca latitude e longitude da cidade
 */
async function getCoordinates(city) {
  const encodedCity = encodeURIComponent(city);

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1&language=pt&format=json`;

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
 * Busca previsão do tempo para os próximos 5 dias
 */
async function getForecast5Days(latitude, longitude) {
  const url =
    "https://api.open-meteo.com/v1/forecast" +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    "&daily=weathercode,temperature_2m_max,temperature_2m_min" +
    "&timezone=auto";

  const response = await fetch(url);
  const data = await response.json();

  if (!data.daily) {
    console.error("Resposta da API:", data);
    throw new Error("Não foi possível obter a previsão de 5 dias.");
  }

  return data.daily;
}


/**
 * Renderiza a previsão de 5 dias
 */
function renderForecast(forecast) {
  if (!forecast || !forecast.time) return;

  let forecastHTML = `<div class="forecast">`;

  // Hoje + próximos 5 dias
  for (let i = 0; i <= 5; i++) {
    const [year, month, day] = forecast.time[i].split("-");
    const date = new Date(year, month - 1, day); // FORÇA data local

    const dayName = date.toLocaleDateString("pt-BR", {
      weekday: "short"
    });

    const dayNumber = date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit"
    });

    const icon = getWeatherIcon(forecast.weathercode[i]);

    forecastHTML += `
      <div class="forecast-card">
        <span class="day">${dayName}</span>
        <span class="date">${dayNumber}</span>
        <span class="icon">${icon}</span>
        <span class="temp-max">${forecast.temperature_2m_max[i]}°</span>
        <span class="temp-min">${forecast.temperature_2m_min[i]}°</span>
      </div>
    `;
  }

  forecastHTML += `</div>`;

  weatherResult.innerHTML += forecastHTML;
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
        const forecast = await getForecast5Days(
      location.latitude,
      location.longitude
    );
    renderWeather(location.name, location.country, weather);
    renderForecast(forecast);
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
