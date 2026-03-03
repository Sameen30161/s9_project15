import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState(null);
  const [condition, setCondition] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const getWeatherCondition = (code) => {
    if (code === 0) return "Clear Sky ☀️";
    if ([1, 2, 3].includes(code)) return "Cloudy ☁️";
    if (code >= 51 && code <= 82) return "Rainy 🌧️";
    if (code >= 45 && code <= 48) return "Windy 🌬️";
    return "Normal";
  };

  const fetchTemperature = async () => {
    try {
      setError("");
      setTemp(null);

      const geo = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        { params: { name: city, count: 1 } }
      );

      if (!geo.data.results) {
        setError("City not found");
        return;
      }

      const { latitude, longitude } = geo.data.results[0];

      const weather = await axios.get(
        "https://api.open-meteo.com/v1/forecast",
        {
          params: { latitude, longitude, current_weather: true }
        }
      );

      const current = weather.data.current_weather;

      setTemp(current.temperature);
      setCondition(getWeatherCondition(current.weathercode));

    } catch {
      setError("Unable to fetch weather data");
    }
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d8f3dc, #b7e4c7)"
      }}
    >

      {/* 🌿 NAVBAR */}
      <nav
        className="navbar navbar-expand-lg px-4"
        style={{ backgroundColor: "#52b788" }}
      >
        <span className="navbar-brand fw-bold text-white">
          Weather Dashboard 🌿
        </span>

        <div className="ms-auto">
          <button
            className="btn"
            style={{
              backgroundColor: "#e9fce9",
              color: "#2d6a4f",
              fontWeight: "600"
            }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* 🌿 MAIN CONTENT */}
      <div className="container mt-5">

        <div
          className="card shadow-lg border-0 p-4 mx-auto rounded-4"
          style={{
            maxWidth: "500px",
            backgroundColor: "#f1fff3"
          }}
        >
          <h4
            className="text-center mb-4 fw-bold"
            style={{ color: "#2d6a4f" }}
          >
            Live City Temperature
          </h4>

          <input
            className="form-control mb-3 shadow-sm"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchTemperature()}
          />

          <button
            className="btn w-100 mb-3 fw-semibold"
            style={{
              backgroundColor: "#74c69d",
              border: "none",
              color: "white"
            }}
            onClick={fetchTemperature}
          >
            Get Temperature
          </button>

          {temp !== null && (
            <div
              className="alert text-center"
              style={{
                backgroundColor: "#d8f3dc",
                color: "#1b4332",
                border: "none"
              }}
            >
              <h5>{city}</h5>
              <p className="mb-1">
                Temperature: <b>{temp}°C</b>
              </p>
              <p>
                Condition: <b>{condition}</b>
              </p>
            </div>
          )}

          {error && (
            <div className="alert alert-danger text-center">
              {error}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default UserDashboard;