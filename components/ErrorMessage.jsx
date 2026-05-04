export function ErrorMessage({ message, onDismiss }) {
  // Determine error type for better UX
  const isApiKeyError = message.includes('API key') || message.includes('Missing API key');
  const isNotFound = message.includes('not found');
  const isNetwork = message.includes('Network error');

  const getIcon = () => {
    if (isApiKeyError) return '🔑';
    if (isNotFound) return '🔍';
    if (isNetwork) return '📡';
    return '⚠️';
  };

  const getTitle = () => {
    if (isApiKeyError) return 'API Key Required';
    if (isNotFound) return 'Location Not Found';
    if (isNetwork) return 'Connection Error';
    return 'Something Went Wrong';
  };

  return (
    <div className="error-container" role="alert" aria-live="assertive">
      <div className="error-icon">{getIcon()}</div>
      <div className="error-content">
        <h4 className="error-title">{getTitle()}</h4>
        <p className="error-message">{message}</p>
        {isApiKeyError && (
          <p className="error-hint">
            Get a free API key at{' '}
            <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">
              openweathermap.org
            </a>
            {' '}and add it to your <code>.env</code> file.
          </p>
        )}
        {isNotFound && (
          <p className="error-hint">
            Try searching for a major city name, a valid zip code (e.g., <code>10001</code>), or coordinates (e.g., <code>40.7128,-74.0060</code>).
          </p>
        )}
      </div>
      {onDismiss && (
        <button className="error-dismiss" onClick={onDismiss} aria-label="Dismiss error">
          ✕
        </button>
      )}
    </div>
  );
}
