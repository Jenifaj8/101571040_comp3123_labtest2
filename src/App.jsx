/*
Purpose: Manage weather requests and application states.
Display a compact search at the top right and the weather overview below.
*/

import { useEffect, useState } from 'react';
import SearchForm from './components/SearchForm.jsx';
import WeatherCard from './components/WeatherCard.jsx';
import { getWeather } from './services/weatherService.js';
import './App.css';

function App() {
  const [search, setSearch] = useState({ city: 'Toronto' });
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load weather initially and whenever a search is submitted.
  useEffect(() => {
    const subscription = getWeather(search.city).subscribe({
      next: (data) => {
        setWeather(data);
        setError('');
        setLoading(false);
      },

      error: (requestError) => {
        setWeather(null);
        setError(
          requestError.message || 'Unable to connect. Please try again.'
        );
        setLoading(false);
      },
    });

    // Cancel the subscription before another request or when unmounting.
    return () => {
      subscription.unsubscribe();
    };
  }, [search]);

  // Validate the search and request weather for the entered city.
  function handleSearch(city) {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
      setError('Please enter a city name.');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);
    setSearch({ city: trimmedCity });
  }

  return (
    <main className="app">
      {/* Keep branding on the left and a small search on the right. */}
      <header className="app-header">
        <div className="brand-block">
          <div className="brand">
            <span className="brand-icon" aria-hidden="true">
              ☀
            </span>

            <span>City Weather</span>
          </div>

          <p className="course-label">COMP3123 · Lab Test 2</p>
        </div>

        <SearchForm onSearch={handleSearch} loading={loading} />
      </header>

      <section className="intro">
        <h1>
          Weather <strong>Forecast</strong>
        </h1>
      </section>

      {loading && (
        <div className="status-message" role="status">
          Loading weather...
        </div>
      )}

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      {/* The weather component contains both columns and the forecast. */}
      {!loading && weather && <WeatherCard weather={weather} />}

      <footer className="app-footer">
        <p>Jenifa Joseph · 101571040</p>

        <a
          href="https://openweathermap.org/"
          target="_blank"
          rel="noreferrer"
        >
          Weather data by OpenWeather
        </a>
      </footer>
    </main>
  );
}

export default App;