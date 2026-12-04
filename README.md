# COMP3123 Lab Test 2 – City Weather

**Student:** Jenifa Joseph  
**Student ID:** 101571040  
**Course:** COMP3123 – Full Stack Development I

## Project Description

City Weather is a React application that displays current weather and a five-day forecast for a searched city. It retrieves weather data from OpenWeatherMap and displays the results in a responsive dashboard with a cloud background.

## Links

- [Live Application](https://101571040-comp3123-labtest2.vercel.app/)
- [GitHub Repository](https://github.com/Jenifaj8/101571040_comp3123_labtest2)

## Features

- Search for a city, optionally including its country code.
- Load Toronto automatically when the application opens.
- Display the location, temperature, weather description, and weather icon.
- Show feels-like temperature, humidity, wind speed, and current temperature range.
- Display five upcoming forecast days with weather icons and temperatures.
- Show sunrise and sunset using the city's local time.
- Display loading feedback and error messages.
- Adjust the layout for smaller screens.

## Technologies

- React
- JavaScript
- Vite
- RxJS
- CSS
- OpenWeatherMap API
- Postman
- Vercel

## React Requirements

- **State:** `useState` manages weather data, search input, loading, and errors.
- **Effects:** `useEffect` loads weather initially and after a search.
- **Props:** Data and event handlers are passed to `SearchForm` and `WeatherCard`.
- **Observables:** RxJS handles API requests. Subscriptions are cancelled during effect cleanup.

## API Used

This application uses the OpenWeatherMap API.

### Current Weather

```text
https://api.openweathermap.org/data/2.5/weather
```

Parameters:

- `q`: City name, optionally including a country code.
- `appid`: OpenWeatherMap API key.
- `units`: Set to `metric`.

### Five-Day Forecast

```text
https://api.openweathermap.org/data/2.5/forecast
```

Parameters:

- `lat` and `lon`: Coordinates returned by the current-weather request.
- `appid`: OpenWeatherMap API key.
- `units`: Set to `metric`.

Weather icons use the icon code returned by the API.

## Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Jenifaj8/101571040_comp3123_labtest2.git
cd 101571040_comp3123_labtest2
```

### 2. Install Dependencies

Use a supported Node.js version, such as Node.js 22.12+ or 24.

```bash
npm install
```

### 3. Get a Free OpenWeatherMap API Key

1. Visit [OpenWeatherMap Sign Up](https://home.openweathermap.org/users/sign_up).
2. Create a free account and verify your email address.
3. Sign in and open [My API Keys](https://home.openweathermap.org/api_keys).
4. Copy your generated API key.

This application uses the Current Weather and Five-Day Forecast APIs available on the free plan. New API keys may take up to two hours to activate.

### 4. Configure the API Key

Create a `.env` file in the project root, beside `package.json`.

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the key from your OpenWeatherMap account.

A `.env.example` file is included as a reference.

The `.env` file is excluded from Git. Because this is a browser application, the `VITE_` value is included in the built client application.

### 5. Start the Application

```bash
npm run dev
```

Open the Local URL displayed in the terminal.

Restart the development server after changing `.env`.

## Build and Code Checks

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint:

```bash
npm run lint
```

The production build and lint checks passed during development.

## Deployment

The application is deployed on Vercel using:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `VITE_OPENWEATHER_API_KEY`

When deploying your own copy, add your OpenWeatherMap API key to the Vercel project's environment variables before deployment.

## Screenshots

### Toronto, Canada

The deployed application showing current weather and the five-day forecast for Toronto.

![Toronto weather dashboard](screenshots/weather-toronto.png)

### Castries, Saint Lucia

The deployed application after searching for another city.

![Castries weather dashboard](screenshots/weather-castries.png)

## Postman Testing

Both API endpoints were tested using GET requests in Postman.

| Request | Location | Result |
|---|---|---|
| Current weather | Toronto | 200 OK |
| Five-day forecast | Toronto coordinates | 200 OK |

Postman response screenshots are included in the separate submission document.

## Notes and Assumptions

- Temperatures are displayed in Celsius.
- Wind speed is converted from metres per second to kilometres per hour.
- The High/Low section shows the API's current reported temperature range, not full-day extremes.
- The forecast endpoint provides readings at three-hour intervals. The app selects the reading closest to midday for each upcoming local date.
- Forecast temperatures represent the selected times, not daily averages.
- Dates and times use the city's UTC offset returned by the API.
- Weather information changes as the API updates.