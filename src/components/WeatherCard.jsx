/*
Purpose: Display current weather and a five-day forecast in one card.
Show feels-like temperature beneath the weather icon, the current
temperature range on the right, and sunrise/sunset below the forecast.
*/

import { getDailyForecast } from '../services/weatherService.js';

// Format numbers and handle unavailable information.
function formatValue(value, unit = '', digits = 0) {
  if (!Number.isFinite(value)) {
    return 'N/A';
  }

  return `${value.toFixed(digits)}${unit}`;
}

// Format dates and times using the searched city's UTC offset.
function formatLocalDate(timestamp, timezone, options) {
  if (!Number.isFinite(timestamp)) {
    return 'N/A';
  }

  const localDate = new Date((timestamp + timezone) * 1000);

  return localDate.toLocaleString('en-CA', {
    ...options,
    timeZone: 'UTC',
  });
}

function formatTime(timestamp, timezone) {
  return formatLocalDate(timestamp, timezone, {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function WeatherCard({ weather }) {
  const condition = weather.weather[0];
  const timezone = weather.timezone ?? 0;
  const forecastTimezone = weather.forecast?.city?.timezone ?? timezone;
  const forecastDays = getDailyForecast(weather.forecast);
  const isNight = condition.icon.endsWith('n');

  // Convert wind speed from metres per second to kilometres per hour.
  const windSpeed = Number.isFinite(weather.wind?.speed)
    ? weather.wind.speed * 3.6
    : undefined;

  const details = [
    {
      label: 'Humidity',
      value: formatValue(weather.main.humidity, '%'),
    },
    {
      label: 'Wind speed',
      value: formatValue(windSpeed, ' km/h', 1),
    },
  ];

  return (
    <section
      className={`weather-card ${isNight ? 'night' : ''}`}
      aria-label="Weather overview"
    >
      {/* Left: current weather and feels-like temperature. */}
      <section className="current-weather" aria-label="Current weather">
        <p className="eyebrow">CURRENT WEATHER</p>

        <p className="current-day">
          {formatLocalDate(weather.dt, timezone, {
            weekday: 'long',
          })}
        </p>

        <p className="current-date">
          {formatLocalDate(weather.dt, timezone, {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </p>

        <h2 className="current-location">
          {weather.name}
          {weather.sys?.country ? `, ${weather.sys.country}` : ''}
        </h2>

        <p className="temperature">
          {Math.round(weather.main.temp)}
          <span>°C</span>
        </p>

        <p className="condition">{condition.description}</p>

        <img
          className="current-weather-icon"
          src={`https://openweathermap.org/img/wn/${condition.icon}@4x.png`}
          alt={condition.description}
          width="120"
          height="120"
        />

        {/* Display feels-like temperature below the weather icon. */}
        <p className="feels-like">
          Feels like
          <strong>
            {formatValue(weather.main.feels_like, '°C')}
          </strong>
        </p>

        <div className="current-bottom">
          <span className="time-badge">
            {isNight ? 'Night' : 'Day'}
          </span>

          <p className="updated">
            Observed at {formatTime(weather.dt, timezone)} local time
          </p>
        </div>
      </section>

      <div className="weather-right">
        {/* Right: humidity and wind speed. */}
        <section className="current-stats" aria-label="Current conditions">
          <h3 className="panel-title">Current conditions</h3>

          <dl className="stats-list">
            {details.map((detail) => (
              <div className="stat-row" key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* These values are the API's current reported minimum/maximum. */}
        <section
          className="temperature-range"
          aria-label="Current temperature range"
        >
          <h3>Current temperature range</h3>

          <dl className="range-values">
            <div>
              <dt>High</dt>
              <dd>{formatValue(weather.main.temp_max, '°C')}</dd>
            </div>

            <div>
              <dt>Low</dt>
              <dd>{formatValue(weather.main.temp_min, '°C')}</dd>
            </div>
          </dl>
        </section>

        {/* Display the upcoming five days below the current readings. */}
        <section className="forecast-section" aria-label="Five-day forecast">
          <h3 className="panel-title">5-day forecast</h3>

          {forecastDays.length > 0 ? (
            <>
              <div className="forecast-grid">
                {forecastDays.map((day) => (
                  <article className="forecast-day" key={day.dt}>
                    <h4>
                      {formatLocalDate(day.dt, forecastTimezone, {
                        weekday: 'short',
                      })}
                    </h4>

                    <p className="forecast-date">
                      {formatLocalDate(day.dt, forecastTimezone, {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>

                    <img
                      src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                      alt={day.weather[0].description}
                      width="60"
                      height="60"
                    />

                    <p className="forecast-temperature">
                      {Math.round(day.main.temp)}°C
                    </p>

                    <p className="forecast-condition">
                      {day.weather[0].description}
                    </p>

                    <p className="forecast-time">
                      {formatTime(day.dt, forecastTimezone)}
                    </p>
                  </article>
                ))}
              </div>

              <p className="forecast-note">
                Forecasts closest to midday. Times are local to the city.
              </p>
            </>
          ) : (
            <p className="forecast-unavailable" role="status">
              {weather.forecastError || 'No forecast is available right now.'}
            </p>
          )}
        </section>

        {/* Place each time directly beside its label. */}
        <dl className="sun-times">
          <div>
            <dt>Sunrise</dt>
            <dd>{formatTime(weather.sys?.sunrise, timezone)}</dd>
          </div>

          <div>
            <dt>Sunset</dt>
            <dd>{formatTime(weather.sys?.sunset, timezone)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export default WeatherCard;