export function LoadingSkeleton() {
  return (
    <div className="skeleton-wrapper" aria-busy="true" aria-label="Loading weather data">
      <div className="skeleton-current">
        <div className="skeleton-header">
          <div className="skeleton-block skeleton-city" />
          <div className="skeleton-block skeleton-date" />
        </div>
        <div className="skeleton-main">
          <div>
            <div className="skeleton-block skeleton-temp" />
            <div className="skeleton-block skeleton-desc" />
          </div>
          <div className="skeleton-block skeleton-icon-lg" />
        </div>
        <div className="skeleton-details">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton-block skeleton-detail" />
          ))}
        </div>
      </div>
      <div className="skeleton-forecast">
        <div className="skeleton-block skeleton-title" />
        <div className="forecast-grid">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-block skeleton-fc-day" />
              <div className="skeleton-block skeleton-fc-icon" />
              <div className="skeleton-block skeleton-fc-temp" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
