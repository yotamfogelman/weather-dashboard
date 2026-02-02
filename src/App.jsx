import { useWeatherData } from './hooks/useWeatherData.js';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import ForecastList from './components/ForecastList.jsx';
import './styles/App.css';

function App() {
  const { weatherData, isLoading, error } = useWeatherData();

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Singapore Weather Dashboard</h1>
        <p className="app-subtitle">Current conditions and 3-day forecast</p>
      </header>

      <main className="app-main">
        {isLoading && <LoadingSpinner />}

        {error && !weatherData && <ErrorMessage message={error} />}

        {weatherData && (
          <>
            {error && (
              <div className="warning-banner">
                ⚠️ {error}
              </div>
            )}

            <CurrentWeather current={weatherData.current} />
            <ForecastList forecast={weatherData.forecast} />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>Weather data provided by OpenWeatherMap</p>
      </footer>
    </div>
  );
}

export default App;
