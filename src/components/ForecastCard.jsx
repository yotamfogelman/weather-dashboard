import { formatForecastDate } from '../utils/dateFormatter.js';
import '../styles/components/ForecastCard.css';

function ForecastCard({ forecast }) {
  const iconUrl = `https://openweathermap.org/img/wn/${forecast.icon}@2x.png`;
  const formattedDate = formatForecastDate(forecast.date);

  return (
    <div className="forecast-card">
      <div className="forecast-date">
        <p>{formattedDate}</p>
      </div>

      <img
        src={iconUrl}
        alt={forecast.description}
        className="forecast-icon"
      />

      <div className="forecast-temps">
        <div className="forecast-high">
          <span className="temp-label">High</span>
          <span className="temp-value">{forecast.tempMax}°</span>
        </div>
        <div className="forecast-low">
          <span className="temp-label">Low</span>
          <span className="temp-value">{forecast.tempMin}°</span>
        </div>
      </div>

      <div className="forecast-description">
        <p>{forecast.description.charAt(0).toUpperCase() + forecast.description.slice(1)}</p>
      </div>
    </div>
  );
}

export default ForecastCard;
