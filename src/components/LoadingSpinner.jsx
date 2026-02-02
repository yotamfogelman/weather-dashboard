import '../styles/components/LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Loading weather data...</p>
    </div>
  );
}

export default LoadingSpinner;
