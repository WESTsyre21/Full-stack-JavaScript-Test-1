import React, { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { getWeatherData } from "./weatherService";
import WeatherChart from "./LineChart";

const SearchBar = ({ onSearch }) => {
    const [location, setLocation] = useState("");
    return (
        <div className="input-container">
            <input
                type="text"
                placeholder="Enter City (e.g. London)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
            />
            <button onClick={() => onSearch(location)}>Search</button>
        </div>
    );
};

export default function App() {
    const [weatherData, setWeatherData] = useState([]);
    const [error, setError] = useState("");

    const handleSearch = async (city) => {
        const query = city.trim();
        if (!query) {
            setError("Please enter a city name.");
            return;
        }

        try {
            setError("");
            const data = await getWeatherData(query);
            setWeatherData(data);
        } catch (err) {
            const message = err.message.toLowerCase();
            if (message.includes("missing vite_weather_api_key") || message.includes("invalid api key") || message.includes("unauthorized")) {
                setError("API key is missing or invalid. Check root/.env and use a valid OpenWeatherMap API key.");
            } else if (message.includes("city not found")) {
                setError("Could not find that city. Try again!");
            } else {
                setError("Unable to fetch weather data. Check the browser console for details.");
            }
        }
    };

    // Insight Logic: Find the best day (warmest)
    const bestDay = weatherData.length > 0
        ? [...weatherData].sort((a, b) => b.temperature - a.temperature)[0]
        : null;

    return (
        <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
            <h1>Weather Trend Planner</h1>
            <SearchBar onSearch={handleSearch} />

            {error && <p style={{ color: "red" }}>{error}</p>}

            {weatherData.length > 0 && (
                <div>
                    <h2>Forecast for the next 5 days</h2>
                    <WeatherChart data={weatherData} />

                    <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px" }}>
                        <strong>Insight:</strong>
                        <p>Best day for outdoor activities: {bestDay.date} ({bestDay.temperature}°C)</p>
                    </div>
                </div>
            )}
            <Analytics />
        </div>
    );
}