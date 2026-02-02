import '../styles/components/ErrorMessage.css';

function ErrorMessage({ message }) {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h2 className="error-title">Oops! Something went wrong</h2>
      <p className="error-message">{message}</p>
      <div className="error-help">
        <p className="error-help-title">Need help?</p>
        <ul className="error-help-list">
          <li>Check your internet connection</li>
          <li>Verify your API key is set in the .env file</li>
          <li>Make sure your API key is activated (wait 10-15 minutes after signup)</li>
          <li>Restart the development server after changing .env</li>
        </ul>
      </div>
    </div>
  );
}

export default ErrorMessage;
