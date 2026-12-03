/*
Purpose: Manage the city search input using state and pass the
entered city to the parent component through props.
*/

import { useState } from 'react';

function SearchForm({ onSearch, loading }) {
  const [city, setCity] = useState('');

  // Prevent page refresh and send the city to the parent component.
  function handleSubmit(event) {
    event.preventDefault();
    onSearch(city);
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label htmlFor="city">Search for a city</label>

      <div className="search-controls">
        <input
          id="city"
          type="text"
          placeholder="Example: Toronto, CA"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          disabled={loading}
          maxLength={100}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      <p className="search-hint">
        Add a country code to narrow your search, such as London, GB.
      </p>
    </form>
  );
}

export default SearchForm;