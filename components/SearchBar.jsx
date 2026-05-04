import { useState } from 'react';

export function SearchBar({ onSearch, onGPS, loading }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onSearch(input.trim());
  };

  return (
    <div className="search-container">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-wrapper">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="City, zip code, or lat,lon coordinates..."
            disabled={loading}
            aria-label="Location search"
          />
        </div>
        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading || !input.trim()}
        >
          {loading ? <span className="spinner" /> : 'Search'}
        </button>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={onGPS}
          disabled={loading}
          title="Use my current location"
        >
          <span>📍</span>
          <span>My Location</span>
        </button>
      </form>
      <p className="search-hint">
        Try: <span onClick={() => { setInput('London'); }}>London</span> · <span onClick={() => { setInput('10001'); }}>10001</span> · <span onClick={() => { setInput('48.8566,2.3522'); }}>48.8566,2.3522</span> · <span onClick={() => { setInput('Eiffel Tower'); }}>Eiffel Tower</span>
      </p>
    </div>
  );
}
