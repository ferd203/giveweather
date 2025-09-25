// Apike Key pour OpenWeatherMap
const apiKey = 'eadfdea1ce51650182162a62d9f47afa';

// Recupérer la position de l'utilisateur
function geolocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);

    } else {
        alert("Geolocation is not supported by this browser.");
    }
    
}

function showPosition(position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;
    var apiCord = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
    fetch(apiCord)
    .then(response => response.json())  // Convert response to JSON
      .then(data => {   
            console.log(data);
            document.getElementById('temperature').innerText = `Temperature : ${data.main.temp}°C`;
            document.getElementById('description').innerText = data.weather[0].description;
            document.getElementById('humidity').innerText = `Humidié: ${data.main.humidity}%`;
            document.getElementById('wind').innerText = `Wind Speed: ${data.wind.speed} m/s`;
       });
}

// Recupérer la météo de la ville
function getWeather() {

    console.log("Get Weather");
    ville = document.getElementById('city').value;

    var apiCord = `https://api.openweathermap.org/data/2.5/weather?q=${ville}&units=metric&appid=${apiKey}`;
    fetch(apiCord)
    .then(response => response.json())  // Convert response to JSON
      .then(data => {   
            console.log(data);
            document.getElementById('temperature').innerText = `Temperature : ${data.main.temp}°C`;
            document.getElementById('description').innerText = data.weather[0].description;
            document.getElementById('humidity').innerText = `Humidié: ${data.main.humidity}%`;
            document.getElementById('wind').innerText = `Wind Speed: ${data.wind.speed} m/s`;
       });
}
    
// Recuperer les valeurs par ville

async function getWeatherbyCity() {
    let ville = document.getElementById('city').value;
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ville}&units=metric&appid=${apiKey}`);
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
            console.log(response);
    
    }
    const data = await response.json();
    document.getElementById('temperature').innerText = `Temperature : ${data.main.temp}°C`;
    document.getElementById('description').innerText = data.weather[0].description;
    document.getElementById('humidity').innerText = `Humidié: ${data.main.humidity}%`;
    document.getElementById('wind').innerText = `Wind Speed: ${data.wind.speed} m/s`;   
    

}
    catch(error) {
        console.error('There has been a problem with your fetch operation:', error);
    divError = document.getElementById('weather-display');
    divError.innerHTML = `City not found! ${error.message}`;;
        return;
    }
}

