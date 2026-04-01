# Setup Instructions

## 1. Install dependencies

From the project root, run:

```bash
npm install
```

## 2. Configure environment variables

Create or update `root/.env` with a valid OpenWeatherMap API key.

Example:

```text
VITE_WEATHER_API_KEY=your_openweathermap_api_key_here
```

> Make sure the key is placed in `root/.env` because `vite.config.js` sets `envDir: "./root"`.

## 3. Run the app locally

Start development mode with:

```bash
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

## 4. Build for production

To create a production bundle:

```bash
npm run build
```

To preview the built app locally:

```bash
npm run preview
```

## 5. Common issues

- `API key is missing or invalid.`
  - Confirm `root/.env` exists.
  - Confirm `VITE_WEATHER_API_KEY` is set correctly.
  - Restart `npm run dev` after changing `.env`.

- `Could not find that city. Try again!`
  - Verify the city name spelling.
  - Use a valid city name recognized by OpenWeatherMap.

## 6. Notes

- `Components/App.jsx` contains search and error handling logic.
- `Components/weatherService.js` makes the OpenWeatherMap request and formats the forecast for chart rendering.
- `root/.env` is intentionally outside the `Components` folder so it is loaded by Vite at runtime.
