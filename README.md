
# Multi-Page Weather App

## Project Overview

The Multi-Page Weather App is a responsive web application built using React. It allows users to check current weather information for different cities around the world.

Users can view temperature, humidity, and weather conditions. They can also switch between Celsius and Fahrenheit.

## Features

- Current weather information
- Six selectable cities
- Celsius and Fahrenheit conversion
- Saves selected city and temperature unit using Local Storage
- Home, About, and Contact pages
- Navigation using React Router
- Responsive design for desktop and mobile devices

## Technologies Used

- React.js
- JavaScript
- CSS
- React Router DOM
- OpenWeatherMap API
- Vite

## Weather API

This project uses the OpenWeatherMap Current Weather Data API to retrieve live weather information.

Website: https://openweathermap.org/api

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Sadikshya-Basnet/multi-page-weather-app.git
   ```

2. Navigate to the project folder:

   ```bash
   cd multi-page-weather-app
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the project root and add your API key:

   ```env
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL shown in your terminal.

## Environment Variables

| Variable | Description |
|---|---|
| VITE_WEATHER_API_KEY | OpenWeatherMap API key |

**Important:** Never upload your actual `.env` file or API key to GitHub.

## Author

Developed as a React web development project.
