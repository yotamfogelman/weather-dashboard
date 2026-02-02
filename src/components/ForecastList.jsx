import ForecastCard from './ForecastCard.jsx';

function ForecastList({ forecast }) {
  return (
    <div className="forecast-section">
      <h3 className="forecast-title">3-Day Forecast</h3>
      <div className="forecast-list">
        {forecast.map((day, index) => (
          <ForecastCard key={day.date || index} forecast={day} />
        ))}
      </div>
    </div>
  );
}

export default ForecastList;
