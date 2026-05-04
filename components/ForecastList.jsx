function ForecastCard({ day, unit }) {
  const date = new Date(day.dt * 1000);
  const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const iconUrl = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;
  const unitSymbol = unit === 'metric' ? '°C' : '°F';

  return (
    <div className="forecast-card">
      <p className="forecast-day">{dayName}</p>
      <p className="forecast-date">{dateStr}</p>
      <img
        src={iconUrl}
        alt={day.weather[0].description}
        className="forecast-icon"
      />
      <p className="forecast-desc">{day.weather[0].description}</p>
      <div className="forecast-temps">
        <span className="temp-high">{Math.round(day.main.temp_max)}{unitSymbol}</span>
        <span className="temp-separator">/</span>
        <span className="temp-low">{Math.round(day.main.temp_min)}{unitSymbol}</span>
      </div>
      <div className="forecast-extra">
        <span>💧 {day.main.humidity}%</span>
        {day.pop > 0 && <span>🌧️ {Math.round(day.pop * 100)}%</span>}
      </div>
    </div>
  );
}

export function ForecastList({ forecast, unit }) {
  return (
    <div className="forecast-section">
      <h3 className="section-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {forecast.map((day) => (
          <ForecastCard key={day.dt} day={day} unit={unit} />
        ))}
      </div>
    </div>
  );
}
