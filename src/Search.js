import React, { useState } from "react";
import axios from "axios";
import ReactAnimatedWeather from "react-animated-weather";

export default function Weather(props) {
  const [city, setCity] = useState(props.city || "");
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [wind, setWind] = useState(null);
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("CLEAR_DAY");

  const iconsMap = {
    "clear sky": "CLEAR_DAY",
    "few clouds": "PARTLY_CLOUDY_DAY",
    "scattered clouds": "PARTLY_CLOUDY_DAY",
    "broken clouds": "CLOUDY",
    "shower rain": "RAIN",
    rain: "RAIN",
    thunderstorm: "WIND",
    snow: "SNOW",
    mist: "FOG",
  };

  function handleSubmit(event) {
    event.preventDefault();
    let apiKey = "5f472b7acba333cd8a035ea85a0d4d4c";
    let units = "metric";
    let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${units}`;

    axios.get(apiUrl).then(displayWeather);
  }

  function displayWeather(response) {
    setTemperature(Math.round(response.data.main.temp));
    setHumidity(response.data.main.humidity);
    setWind(Math.round(response.data.wind.speed));
    const weatherDesc = response.data.weather[0].description;
    setDescription(weatherDesc);
    setIcon(iconsMap[weatherDesc] || "CLEAR_DAY");
  }

  function updateCity(event) {
    setCity(event.target.value);
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="search" value={city} onChange={updateCity} />
        <input type="submit" value="Search" />
      </form>
      <br />
      {temperature !== null && (
        <div>
          <ul>
            <li>Temperature: {temperature}°C</li>
            <li>Description: {description}</li>
            <li>Humidity: {humidity}%</li>
            <li>Wind: {wind} km/h</li>
          </ul>
          <ReactAnimatedWeather
            icon={icon}
            color="#000"
            size={64}
            animate={true}
          />
        </div>
      )}
    </div>
  );
}
