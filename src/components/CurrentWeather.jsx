import '../styles/components/CurrentWeather.css';

function CurrentWeather({ current }) {
  const iconUrl = `https://openweathermap.org/img/wn/${current.icon}@2x.png`;

  return (
    <div className="current-weather">
      <div className="current-location">
        <h2>{current.location}</h2>
      </div>

      <div className="current-main">
        <img
          src={iconUrl}
          alt={current.description}
          className="current-icon"
        />
        <div className="current-temp">
          <span className="temp-value">{current.temp}</span>
          <span className="temp-unit">°C</span>
        </div>
      </div>

      <div className="current-description">
        <p>{current.description.charAt(0).toUpperCase() + current.description.slice(1)}</p>
      </div>

      <div className="current-details">
        <div className="detail-item">
          <span className="detail-label">Feels like</span>
          <span className="detail-value">{current.feelsLike}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{current.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{current.windSpeed} m/s</span>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
