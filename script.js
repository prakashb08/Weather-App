
const apiKey = "a71568f3570169886e43a5c11a47b511"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="
const cityId = document.querySelector(".city") 
const temp = document.querySelector(".temp")
const weatherIcon = document.querySelector(".weather-icon")
const humidity = document.querySelector(".humidity")
const wind = document.querySelector(".wind")
const searchBtn = document.querySelector(".search button")
const searchInput = document.querySelector(".search input")


async function checkWeather(city) {
    const response = await fetch(apiUrl + city +  `&appid=${apiKey}` )
   if(response.status == 404) {
        document.querySelector(".error").style.display = "block"
        document.querySelector(".weather").style.display = "none"
   } else {

    var data = await response.json()
    
    cityId.innerHTML = data.name
    temp.innerHTML = Math.round(data.main.temp) + "°C"
    weatherIcon.src = data.weather[0].main
    humidity.innerHTML = data.main.humidity + "%"
    wind.innerHTML = data.wind.speed + " km/h"

    if(data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/clouds.png"
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src="images/clear.png"
    }
     else if(data.weather[0].main == "Rain"){
        weatherIcon.src="images/rain.png"
    }
     else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src="images/drizzle.png"
    }
     else if(data.weather[0].main == "Mist"){
        weatherIcon.src="images/mist.png"
    }

     document.querySelector(".weather").style.display = "block"
     document.querySelector(".error").style.display = "none"
   }
    
   
}




searchBtn.addEventListener("click", ()=> {
    const city = searchInput.value
    checkWeather(city)
})

searchInput.addEventListener("keyup", (event) => {
    if(event.key == "Enter") {  
        const city = searchInput.value
        checkWeather(city)
    }       
})


