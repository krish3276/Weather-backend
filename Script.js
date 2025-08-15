async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultDiv = document.getElementById("weatherResult");
  if (!city) {
    resultDiv.innerHTML = `<div class="error">Please enter a city name.</div>`;
    return;
  }
  resultDiv.innerHTML = `Loading... ⏳`;

  try {
    const res = await fetch(`http://localhost:5000/weather?city=${city}`);
    const data = await res.json();

    if (data.error) {
      resultDiv.innerHTML = `<div class="error">${data.error}</div>`;
    } else {
      resultDiv.innerHTML = `<div class="city">${data.city}</div>
        <div class="temp">${data.temperature.toFixed(1)}°C</div>
        <div class="condition">${data.condition}</div>`;
    }
  } catch (error) {
    resultDiv.innerHTML = `<div class="error">Unable to fetch weather data.</div>`;
  }
}
