const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 5000;

app.use(cors());

app.get('/weather', async (req, res) => {
    const city = req.query.city;
    if (!city) {
        return res.status(400).json({ error: 'City name is required' });
    }

    try {
        const apiKey = process.env.API_KEY;
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await axios.get(url);

        res.json({
            city: response.data.name,
            temperature: response.data.main.temp,
            condition: response.data.weather[0].description
        });
    } catch (error) {
        res.status(500).json({ error: 'Error fetching weather data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

console.log("API Key:", process.env.API_KEY);

app.get('/weather', async (req, res) => {
  const city = (req.query.city || '').trim();
  const country = (req.query.country || '').trim().toUpperCase(); // e.g., IN, US, GB

  if (!city) {
    return res.status(400).json({ error: 'Please enter a city name (e.g., Delhi).' });
  }

  try {
    const apiKey = process.env.API_KEY;
    const q = country ? `${city},${country}` : city; // Use country if provided
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&appid=${apiKey}&units=metric`;

    const response = await axios.get(url);
    res.json({
      city: response.data.name,
      temperature: response.data.main.temp,
      condition: response.data.weather[0].description
    });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching weather data. Try a different city or country code.' });
  }
});
