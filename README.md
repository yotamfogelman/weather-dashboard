# Singapore Weather Dashboard

A clean, responsive weather dashboard that displays current weather conditions and a 3-day forecast for Singapore using the OpenWeatherMap API.

## Features

- Auto-loads Singapore weather on page load
- Displays current temperature, weather description, and weather icon
- Shows 3-day forecast with daily high/low temperatures and conditions
- Responsive design that works on desktop, tablet, and mobile
- LocalStorage caching to reduce API calls and improve performance
- Comprehensive error handling with user-friendly messages
- Loading states for better user experience

## Tech Stack

- React 18
- Vite (build tool)
- OpenWeatherMap API
- localStorage for data caching
- Plain CSS with responsive design

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- OpenWeatherMap API key (free tier)

## Getting Your OpenWeatherMap API Key

1. **Sign up for OpenWeatherMap**
   - Go to [https://openweathermap.org/register](https://openweathermap.org/register)
   - Create a free account with your email address
   - Verify your email address

2. **Access your API key**
   - Log in to your OpenWeatherMap account
   - Click on your account name in the top-right corner
   - Select "My API Keys" from the dropdown menu
   - Copy your default API key (or create a new one by clicking "Generate")

3. **Wait for activation**
   - New API keys typically take 10-15 minutes to activate
   - If you get 401 errors when running the app, wait a bit and try again

## Installation & Setup

1. **Clone or download this project**
   ```bash
   cd C:\Users\Yotam\Documents\WeatherApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your environment variables**
   - Open the `.env` file in the project root
   - Replace `your_api_key_here` with your actual OpenWeatherMap API key:
     ```
     VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
     ```
   - Save the file
   - **Important**: Never commit your `.env` file to Git (it's already in `.gitignore`)

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open the app**
   - The app will be available at [http://localhost:5173](http://localhost:5173)
   - Weather data will load automatically for Singapore

## Available Scripts

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally

## Project Structure

```
WeatherApp/
├── src/
│   ├── components/          # React components
│   │   ├── CurrentWeather.jsx
│   │   ├── ForecastCard.jsx
│   │   ├── ForecastList.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   ├── services/            # API and storage services
│   │   ├── weatherApi.js
│   │   └── storageService.js
│   ├── hooks/               # Custom React hooks
│   │   └── useWeatherData.js
│   ├── utils/               # Utility functions
│   │   └── dateFormatter.js
│   ├── constants/           # Configuration constants
│   │   └── config.js
│   ├── styles/              # CSS files
│   │   ├── index.css
│   │   ├── App.css
│   │   └── components/
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Application entry point
├── .env                     # Environment variables (not committed)
├── .env.example             # Environment variable template
├── .gitignore               # Git ignore rules
└── README.md                # This file
```

## How It Works

1. **Data Fetching**: The app uses the OpenWeatherMap API to fetch current weather and forecast data for Singapore
2. **Caching**: Weather data is cached in localStorage for 10 minutes to reduce API calls
3. **Auto-Refresh**: After the cache expires (10 minutes), the app automatically fetches fresh data
4. **Error Handling**: If the API fails, the app displays a clear error message and uses cached data if available

## Troubleshooting

### Problem: Getting 401 Unauthorized error

**Solution**:
- Check that your `.env` file exists in the project root
- Verify your API key is correct (no extra spaces)
- Wait 10-15 minutes after creating your API key for it to activate
- Restart the development server after changing `.env`

### Problem: App shows "Network error"

**Solution**:
- Check your internet connection
- Verify you're not behind a firewall blocking API requests
- Try accessing [https://openweathermap.org](https://openweathermap.org) in your browser

### Problem: Weather data not updating

**Solution**:
- The app caches data for 10 minutes by default
- To force a refresh, open DevTools → Application → Local Storage → Clear "weather_singapore"
- Refresh the page

### Problem: Icons not displaying

**Solution**:
- Icons are loaded from OpenWeatherMap's CDN
- Check your internet connection
- Verify the icon URL is correct in the browser's Network tab

## API Rate Limits

- OpenWeatherMap free tier: 1,000 API calls per day
- With 10-minute caching: Maximum ~144 calls per day
- This is well within the free tier limits

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security Notes

- API keys are stored in `.env` and not committed to Git
- The `.env` file is included in `.gitignore` by default
- Never share your API key publicly or commit it to version control
- The API key is exposed in the client bundle (this is normal for client-side API calls)

## Future Enhancements

Potential features to add:
- Manual refresh button
- Temperature unit toggle (°C/°F)
- Search for different cities
- Geolocation support
- Dark mode
- Weather alerts
- Hourly forecast

## License

This project is open source and available for educational purposes.

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Verify your API key is set up correctly
3. Check the browser console for error messages
4. Ensure you're using Node.js 16 or higher

---

Built with React and Vite. Weather data provided by OpenWeatherMap.
