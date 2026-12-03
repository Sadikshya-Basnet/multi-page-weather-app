
function About() {
  return (
    <div className="about-container">
      <h1>About Our Weather App</h1>

      <p className="about-intro">
        Welcome to our Weather App! This application helps users
        check current weather information for different cities
        around the world.
      </p>

      <div className="about-card">
        <h2>Our Purpose</h2>
        <p>
          Our goal is to provide simple and useful weather
          information in one place. Users can easily select a
          city and view its current weather conditions.
        </p>
      </div>

      <div className="about-card">
        <h2>Features</h2>
        <ul>
          <li>Live weather information</li>
          <li>Multiple city selection</li>
          <li>Temperature conversion between Celsius and Fahrenheit</li>
          <li>Saved preferences using Local Storage</li>
          <li>Responsive user interface</li>
        </ul>
      </div>

      <div className="about-card">
        <h2>Technologies Used</h2>
        <ul>
          <li>React.js</li>
          <li>React Router</li>
          <li>JavaScript</li>
          <li>CSS</li>
          <li>OpenWeatherMap API</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
