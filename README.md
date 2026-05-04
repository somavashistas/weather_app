# 🌤 Skywatcher — Weather App

A production-grade React weather application built with Vite.

## Features

- 🔍 Search by **city name**, **zip/postal code**, **GPS coordinates**, or **landmarks**
- 📍 **Geolocation** support — get weather for your current position
- 🌡️ **Current weather** with temperature, humidity, wind, visibility, pressure, sunrise/sunset
- 📅 **5-Day Forecast** with daily high/low, precipitation chance, and weather icons
- 🔄 Toggle between **°C and °F**
- ⚠️ **Graceful error handling** for invalid locations, network issues, and API errors
- 💀 **Loading skeletons** for smooth UX
- 📱 **Responsive** for desktop and mobile

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Get an API key
Sign up free at [openweathermap.org](https://openweathermap.org/api) and get your API key.
> Note: New API keys can take up to 2 hours to activate.

### 3. Add your API key
```bash
cp .env.example .env
```
Then edit `.env`:
```
VITE_WEATHER_API_KEY=your_actual_api_key_here
```

### 4. Start the app
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx        # Location input + GPS button
│   ├── CurrentWeather.jsx   # Current weather display
│   ├── ForecastList.jsx     # 5-day forecast grid
│   ├── ErrorMessage.jsx     # Contextual error display
│   └── LoadingSkeleton.jsx  # Loading state placeholder
├── hooks/
│   └── useWeather.js        # Weather state + API logic
├── services/
│   └── weatherAPI.js        # OpenWeatherMap API calls
├── App.jsx                  # Root component
├── index.css                # Global styles
└── main.jsx                 # Entry point
```

## Error Scenarios Handled

| Scenario | User Message |
|---|---|
| City not found | "Location not found. Try a different city..." |
| Invalid/missing API key | "Missing API key. Please add to .env..." |
| Network failure | "Network error. Check your internet..." |
| GPS denied | "Location access denied. Allow permissions..." |
| GPS unavailable | "Location unavailable. Search manually..." |
| GPS timeout | "Location request timed out..." |
| Rate limited | "Too many requests. Wait a moment..." |

## API Used

- **OpenWeatherMap** — `/data/2.5/weather` (current) and `/data/2.5/forecast` (5-day)
- Free tier: 60 calls/minute, 1,000,000 calls/month
