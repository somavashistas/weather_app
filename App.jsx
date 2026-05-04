import { useState, useRef } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastList } from './components/ForecastList';
import { ErrorMessage } from './components/ErrorMessage';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const { current, forecast, loading, error, unit, getWeather, getByGPS, toggleUnit } = useWeather();
  const [lastSearch, setLastSearch] = useState('');
  const [dismissed, setDismissed] = useState(false);

  const handleSearch = (location) => {
    setLastSearch(location);
    setDismissed(false);
    getWeather(location);
  };

  const handleGPS = () => {
    setDismissed(false);
    getByGPS();
  };

  const handleToggleUnit = () => {
    toggleUnit(lastSearch || (current ? `${current.coord.lat},${current.coord.lon}` : null));
  };

  const showError = error && !dismissed;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🌤</span>
            <span className="logo-text">Skywatcher</span>
          </div>
          <p className="tagline">Real-time weather for any location on Earth</p>
        </div>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} onGPS={handleGPS} loading={loading} />

        {showError && (
          <ErrorMessage
            message={error}
            onDismiss={() => setDismissed(true)}
          />
        )}

        {loading && <LoadingSkeleton />}

        {!loading && current && (
          <div className="results animate-in">
            <CurrentWeather
              data={current}
              unit={unit}
              onToggleUnit={handleToggleUnit}
            />
            {forecast && forecast.length > 0 && (
              <ForecastList forecast={forecast} unit={unit} />
            )}
          </div>
        )}

        {!loading && !current && !error && (
          <div className="empty-state">
            <div className="empty-icon">🌍</div>
            <h2>Search any location</h2>
            <p>Enter a city name, zip code, GPS coordinates, or use your current location to get live weather data.</p>
            <div className="example-searches">
              <p>Examples:</p>
              <div className="example-chips">
                {['Tokyo', 'New York', '90210', '51.5074,-0.1278', 'Mount Everest'].map(ex => (
                  <button
                    key={ex}
                    className="chip"
                    onClick={() => handleSearch(ex)}
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by <a href="https://openweathermap.org" target="_blank" rel="noopener noreferrer">OpenWeatherMap</a></p>
      </footer>
    </div>
  );
}
