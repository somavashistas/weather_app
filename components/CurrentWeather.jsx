function formatTime(unix, timezone) {
  return new Date((unix + timezone) * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  });
}

function getWindDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

function getWeatherGradient(weatherMain) {
  const gradients = {
    Clear: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    Clouds: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
    Rain: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    Drizzle: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    Thunderstorm: 'linear-gradient(135deg, #434343 0%, #000000 100%)',
    Snow: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
    Mist: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
    Fog: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)',
    Haze: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)',
  };
  return gradients[weatherMain] || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
}

export function CurrentWeather({ data, unit, onToggleUnit }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  const unitSymbol = unit === 'metric' ? '°C' : '°F';
  const windUnit = unit === 'metric' ? 'm/s' : 'mph';
  const gradient = getWeatherGradient(data.weather[0].main);

  return (
    <div className="current-weather" style={{ '--weather-gradient': gradient }}>
      <div className="weather-header">
        <div className="location-info">
          <h2 className="city-name">{data.name}</h2>
          <p className="country">{data.sys.country} · {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>
        <button className="unit-toggle" onClick={onToggleUnit} title="Toggle temperature unit">
          {unit === 'metric' ? '°C → °F' : '°F → °C'}
        </button>
      </div>

      <div className="weather-main">
        <div className="temp-section">
          <span className="temperature">{Math.round(data.main.temp)}{unitSymbol}</span>
          <span className="feels-like">Feels like {Math.round(data.main.feels_like)}{unitSymbol}</span>
          <span className="description">{data.weather[0].description}</span>
        </div>
        <div className="icon-section">
          <img
            src={iconUrl}
            alt={data.weather[0].description}
            className="weather-icon-large"
          />
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-card">
          <span className="detail-label">💧 Humidity</span>
          <span className="detail-value">{data.main.humidity}%</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">🌬️ Wind</span>
          <span className="detail-value">{data.wind.speed} {windUnit} {getWindDirection(data.wind.deg)}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">👁️ Visibility</span>
          <span className="detail-value">{data.visibility ? `${(data.visibility / 1000).toFixed(1)} km` : 'N/A'}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">🔽 Pressure</span>
          <span className="detail-value">{data.main.pressure} hPa</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">🌡️ High / Low</span>
          <span className="detail-value">{Math.round(data.main.temp_max)}{unitSymbol} / {Math.round(data.main.temp_min)}{unitSymbol}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">☁️ Cloud Cover</span>
          <span className="detail-value">{data.clouds.all}%</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">🌅 Sunrise</span>
          <span className="detail-value">{formatTime(data.sys.sunrise, data.timezone)}</span>
        </div>
        <div className="detail-card">
          <span className="detail-label">🌇 Sunset</span>
          <span className="detail-value">{formatTime(data.sys.sunset, data.timezone)}</span>
        </div>
      </div>
    </div>
  );
}
