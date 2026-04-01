// weatherService.js
export async function getWeatherData(city) {
    const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
    if (!API_KEY) {
        throw new Error("Missing VITE_WEATHER_API_KEY environment variable.");
    }
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        if (!response.ok) {
            const message = data?.message || response.statusText || "City not found";
            throw new Error(message);
        }

        // Grouping the 3-hour data into daily averages
        const dailyTemps = {};
        data.list.forEach(item => {
            const date = item.dt_txt.split(" ")[0];
            if (!dailyTemps[date]) dailyTemps[date] = [];
            dailyTemps[date].push(item.main.temp);
        });

        // Final array for the Chart: [{ date: '2026-04-01', temperature: 22 }, ...]
        return Object.keys(dailyTemps).map(date => ({
            date: date,
            temperature: Math.round(dailyTemps[date].reduce((a, b) => a + b) / dailyTemps[date].length)
        }));
    } catch (error) {
        console.error("Fetch error:", error);
        throw error;
    }
}