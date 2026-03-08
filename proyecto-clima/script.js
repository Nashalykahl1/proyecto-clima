// API KEY (SIEMPRE PRIMERO)
const apiKey = "5c32316e681dcadc576b716206d71a61";
const baseURL = "https://api.openweathermap.org/data/2.5/weather";

// Elementos del DOM
const button = document.getElementById("searchButton");
const result = document.getElementById("result");
const cityInput = document.getElementById("cityInput");

// Click en el botón
button.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (city === "") {
    alert("Ingresá una ciudad");
    return;
  }

  result.textContent = "Buscando clima...";

  fetch(`${baseURL}?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=es`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Ciudad no encontrada");
      }
      return response.json();
    })
    .then(data => {
      result.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>🌡️ Temperatura: ${Math.round(data.main.temp)} °C</p>
        <p>💧 Humedad: ${data.main.humidity}%</p>
        <p>☁️ ${data.weather[0].description}</p>
      `;
    })
    .catch(error => {
      result.textContent = "No se pudo obtener el clima 😢";
      console.error(error);
    });
});
