import { useState, useEffect } from 'react';
import './CSS/Weather.css';

const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
const TIME_ZONE = 'America/Chicago'; 

const formatTime = (unixSeconds) =>
  new Date(unixSeconds * 1000).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  });

const ICONS = {
  humidity: ['M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z'],
  wind: [
    'M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2', 'M9.6 4.6A2 2 0 1 1 11 8H2', 'M12.6 19.4A2 2 0 1 0 14 16H2',
  ],
  sunrise: [
    'M12 2v8', 'm4.93 10.93 1.41 1.41', 'M2 18h2', 'M20 18h2',
    'm19.07 10.93-1.41 1.41', 'M22 22H2', 'm8 6 4-4 4 4', 'M16 18a4 4 0 0 0-8 0',
  ],
  sunset: [
    'M12 10V2', 'm4.93 10.93 1.41 1.41', 'M2 18h2', 'M20 18h2',
    'm19.07 10.93-1.41 1.41', 'M22 22H2', 'm16 6-4 4-4-4', 'M16 18a4 4 0 0 0-8 0',
  ],
};

function Icon({ name }) {
  return (
    <svg
      className="weather-stat-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="weather-stat">
      <Icon name={icon} />
      <div>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    </div>
  );
}


const sun = ['M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M12 2v2', 'M12 20v2', 'm4.93 4.93 1.41 1.41', 'm17.66 17.66 1.41 1.41', 'M2 12h2', 'M20 12h2', 'm6.34 17.66-1.41 1.41', 'm19.07 4.93-1.41 1.41'];
const moon = ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'];
const cloud = ['M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z'];
const cloudSun = ['M12 2v2', 'm4.93 4.93 1.41 1.41', 'M20 12h2', 'm19.07 4.93-1.41 1.41', 'M15.947 12.65a4 4 0 0 0-5.925-4.128', 'M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z'];
const cloudMoon = ['M10.188 8.5A6 6 0 0 1 16 4a1 1 0 0 0 6 6 6 6 0 0 1-3 5.197', 'M13 16a3 3 0 1 1 0 6H7a5 5 0 1 1 4.9-6Z'];
const rain = ['M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242', 'M16 14v6', 'M8 14v6', 'M12 16v6'];
const drizzle = ['M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242', 'M8 19v1', 'M8 14v1', 'M16 19v1', 'M16 14v1', 'M12 21v1', 'M12 16v1'];
const storm = ['M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973', 'm13 12-3 5h4l-3 5'];
const snow = ['M2 12h20', 'M12 2v20', 'm20 16-4-4 4-4', 'm4 8 4 4-4 4', 'm16 4-4 4-4-4', 'm8 20 4-4 4 4'];
const fog = ['M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242', 'M16 17H7', 'M17 21H9'];


function getConditionPaths(id, icon) {
  const night = icon.endsWith('n');
  if (id >= 200 && id < 300) return storm;
  if (id >= 300 && id < 400) return drizzle;
  if (id >= 500 && id < 600) return rain;
  if (id >= 600 && id < 700) return snow;
  if (id >= 700 && id < 800) return fog;
  if (id === 800) return night ? moon : sun;
  if (id === 801 || id === 802) return night ? cloudMoon : cloudSun;
  return cloud;
}

function ConditionIcon({ id, icon, label }) {
  return (
    <svg
      className="weather-card-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {getConditionPaths(id, icon).map((d) => <path key={d} d={d} />)}
    </svg>
  );
}


function Weather() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function getWeather() {
      try {
        const geoUrl = new URL('https://api.openweathermap.org/geo/1.0/direct');
        geoUrl.searchParams.set('q', 'Houston,TX,US');
        geoUrl.searchParams.set('limit', '1');
        geoUrl.searchParams.set('appid', apiKey);

        const geoResponse = await fetch(geoUrl);
        if (!geoResponse.ok) throw new Error('Could not find location!');
        const geoData = await geoResponse.json();
        if (geoData.length === 0) throw new Error('Could not find city or state!');
        const { lat, lon } = geoData[0];

        const url = new URL('https://api.openweathermap.org/data/2.5/weather');
        url.searchParams.set('lat', lat);
        url.searchParams.set('lon', lon);
        url.searchParams.set('appid', apiKey);
        url.searchParams.set('units', 'imperial');

        const response = await fetch(url);
        if (!response.ok) throw new Error('Could not load weather!');
        setWeather(await response.json());
      } catch (err) {
        setError(err.message);
      }
    }
    getWeather();
  }, []);

  if (error) {
    return (
      <section className="weather">
        <div className="weather-card weather-card--message">
          <p className="weather-error">{error}</p>
        </div>
      </section>
    );
  }

  if (!weather) {
    return (
      <section className="weather">
        <div className="weather-card weather-card--loading" aria-busy="true" />
      </section>
    );
  }

  const { main, sys, wind } = weather;
  const { id, description, icon } = weather.weather[0];

  return (
    <section className="weather">
      <div className="weather-card">
        <div className="weather-card-top">
          <div className="weather-card-current">
            <div className="weather-card-icon-wrap">
              <ConditionIcon id={id} icon={icon} label={description} />
            </div>
            <div>
              <div className="weather-card-temp">{Math.round(main.temp)}°<span>F</span></div>
              <div className="weather-card-desc">{description}</div>
            </div>
          </div>

          <div className="weather-card-range">
            <span className="weather-card-feels">Feels like {Math.round(main.feels_like)}°</span>
            <span className="weather-card-hl">
              H {Math.round(main.temp_max)}° &nbsp;·&nbsp; L {Math.round(main.temp_min)}°
            </span>
          </div>
        </div>

        <dl className="weather-card-stats">
          <Stat icon="humidity" label="Humidity" value={`${main.humidity}%`} />
          <Stat icon="wind" label="Wind" value={`${Math.round(wind.speed)} mph`} />
          <Stat icon="sunrise" label="Sunrise" value={formatTime(sys.sunrise)} />
          <Stat icon="sunset" label="Sunset" value={formatTime(sys.sunset)} />
        </dl>

        <p className="weather-card-updated">Updated {formatTime(weather.dt)}</p>
      </div>
    </section>
  );
}

export default Weather;