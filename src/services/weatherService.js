/*
Purpose: Retrieve current weather and five-day forecast data using
RxJS observables. Select one forecast per day using the city's local time.
*/

import { catchError, defer, map, of, switchMap } from 'rxjs';
import { fromFetch } from 'rxjs/fetch';

// Make an API request and handle unsuccessful responses.
function requestWeather(endpoint, parameters) {
  return defer(() => {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

    if (!apiKey) {
      throw new Error('Add your API key to .env and restart the app.');
    }

    const url = new URL(
      `https://api.openweathermap.org/data/2.5/${endpoint}`
    );

    Object.entries(parameters).forEach(([name, value]) => {
      url.searchParams.set(name, String(value));
    });

    url.searchParams.set('appid', apiKey);
    url.searchParams.set('units', 'metric');

    return fromFetch(url.toString(), {
      selector: async (response) => {
        const data = await response.json();

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error(
              'City not found. Check the spelling and try again.'
            );
          }

          if (response.status === 401) {
            throw new Error(
              'The API key is invalid or still activating. Check your key and try again later.'
            );
          }

          if (response.status === 429) {
            throw new Error(
              'API request limit reached. Please try again later.'
            );
          }

          throw new Error(
            data.message || 'Unable to load the weather.'
          );
        }

        return data;
      },
    });
  });
}

// Load current weather, then request the forecast for the same location.
export function getWeather(city) {
  return requestWeather('weather', { q: city }).pipe(
    switchMap((currentWeather) =>
      requestWeather('forecast', {
        lat: currentWeather.coord.lat,
        lon: currentWeather.coord.lon,
      }).pipe(
        map((forecast) => ({
          ...currentWeather,
          forecast,
          forecastError: '',
        })),

        // Keep current weather visible if only the forecast fails.
        catchError(() =>
          of({
            ...currentWeather,
            forecast: null,
            forecastError:
              'The forecast is currently unavailable. Please search again later.',
          })
        )
      )
    )
  );
}

// Select the forecast closest to midday for each upcoming local date.
export function getDailyForecast(forecast, now = Date.now()) {
  if (!forecast?.list?.length) {
    return [];
  }

  const timezone = forecast.city?.timezone ?? 0;

  const today = new Date(now + timezone * 1000)
    .toISOString()
    .slice(0, 10);

  const days = {};

  for (const item of forecast.list) {
    const localDate = new Date((item.dt + timezone) * 1000);
    const date = localDate.toISOString().slice(0, 10);

    // Show upcoming days because current weather is displayed separately.
    if (date <= today) {
      continue;
    }

    const hour =
      localDate.getUTCHours() + localDate.getUTCMinutes() / 60;

    const distance = Math.abs(hour - 12);

    if (!days[date] || distance < days[date].distance) {
      days[date] = {
        date,
        distance,
        item,
      };
    }
  }

  return Object.values(days)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5)
    .map((day) => day.item);
}