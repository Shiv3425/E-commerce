document.addEventListener('DOMContentLoaded',()=>{
  const cityInput = document.getElementById("city-input")
  const getWeatherBtn = document.getElementById("get-weather-btn")
const weatherInfo = document.getElementById("weather-info")
const cityNameDisplay = document.getElementById("city-name")
const tempatureDisplay = document.getElementById("temperature")
const errorMessage = document.getElementById("error-message")
const descriptionDisplay = document.getElementById("description")

const API_KEY = "ad6ad5bae032a913ad2eaef606587600";
getWeatherBtn.addEventListener('click', async()=>{
    const city = cityInput.value.trim();
    if(!city) return;
    try{
    const weatherData = await fetchWeatherData(city)
    displayWeatherData(weatherData);
}catch(error){
   showError();
}
})


async function fetchWeatherData(city){
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

const response = await fetch(url);
console.log(typeof response);
console.log("RESPONSE", response);

if(!response.ok){
   throw new Error("city Not found");
}
const data = await response.json();
return data;
}

function displayWeatherData(data){
  console.log(data);
  const{name,main,weather} = data;
  cityNameDisplay.textContent = name;
tempatureDisplay.textContent = `Temperature : ${main.temp}`;
  descriptionDisplay.textContent = `Weather : ${weather[0].description}`;
  weatherInfo.classList.remove("hidden");
  errorMessage.classList.add('hidden')
  
}

function showError(){
   weatherInfo.classList.remove('hidden');
   errorMessage.classList.add('hidden');

}


});