const apiKey = "3b294936da89be8ecdbb5563ec8ab86c";

function getWeather() {
  let city = document.getElementById("cityInput").value;

  if (city === "") {
    document.getElementById("error").innerText = "Enter city";
    return;
  }

  document.getElementById("loading").innerText = "Loading...";
  document.getElementById("error").innerText = "";

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {

      if (data.cod != 200) {
        document.getElementById("error").innerText = "Location not found";
        document.getElementById("loading").innerText = "";
        return;
      }

      document.getElementById("cityName").innerText = data.name;
      document.getElementById("temp").innerText = "Temperature: " + data.main.temp + "°C";
      document.getElementById("condition").innerText = "Condition: " + data.weather[0].description;
      document.getElementById("humidity").innerText = "Humidity: " + data.main.humidity + "%";
      document.getElementById("wind").innerText = "Wind: " + data.wind.speed + " m/s";
      document.getElementById("feels").innerText = "Feels like: " + data.main.feels_like + "°C";

      document.getElementById("loading").innerText = "";
    })
    .catch(() => {
      document.getElementById("error").innerText = "Error fetching data";
      document.getElementById("loading").innerText = "";
    });
}