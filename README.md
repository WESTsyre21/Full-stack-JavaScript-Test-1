# Weather Trend Planner

A lightweight React + Vite app for fetching 5-day weather forecast data and displaying the best warm day for outdoor planning.

## Features

- Search weather by city name
- Fetch 5-day forecast from OpenWeatherMap
- Show daily average temperature in a chart
- Highlight the warmest day as an insight

## Project structure

- `Components/`
  - `App.jsx` — main app and search logic
  - `weatherService.js` — OpenWeatherMap fetch service
  - `LineChart.jsx` — chart component for forecast visualization
  - `insightGenerator.jsx` — optional insight generation helper
- `src/main.jsx` — React app entry point
- `index.html` — Vite HTML template
- `vite.config.js` — Vite configuration
- `root/.env` — environment variables loaded by Vite

## Requirements

- Node.js 18+ recommended
- npm
- OpenWeatherMap API key

## Environment variables

The app reads the weather API key from `root/.env` using Vite's `envDir` setting.

Example `root/.env`:

```text
VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
```

## Scripts

- `npm run dev` — start local development server
- `npm run build` — build production bundle
- `npm run preview` — preview production build locally

## Notes

- The OpenWeatherMap key must be a valid API key for the app to fetch forecast data.
- If the key is invalid or missing, the app shows an API key error message.
