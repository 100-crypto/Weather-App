const apiKey = "18c11a0da47e47eda94115118261706";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter"){
        getWeather(cityInput.value);
    }
});

async function getWeather(city){

    if(!city){
        alert("Enter a city name");
        return;
    }

    const url =
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        if(data.error){
            alert(data.error.message);
            return;
        }

        document.getElementById("cityName").innerText =
        `${data.location.name}, ${data.location.country}`;

        animateTemperature(data.current.temp_c);

        document.getElementById("condition").innerText =
        data.current.condition.text;

        document.getElementById("humidity").innerText =
        data.current.humidity + "%";

        document.getElementById("wind").innerText =
        data.current.wind_kph + " km/h";

        document.getElementById("feelslike").innerText =
        data.current.feelslike_c + "°C";

        document.getElementById("uv").innerText =
        data.current.uv;

        document.getElementById("weatherIcon").src =
        "https:" + data.current.condition.icon;

        updateBackground(
            data.current.condition.text.toLowerCase()
        );

    }
    catch(error){
        alert("Unable to fetch weather data");
        console.log(error);
    }
}

function animateTemperature(temp){

    let count = 0;

    const interval = setInterval(()=>{

        document.getElementById("temperature").innerText =
        Math.round(count) + "°C";

        count += temp / 20;

        if(count >= temp){
            document.getElementById("temperature").innerText =
            temp + "°C";

            clearInterval(interval);
        }

    },30);
}

function updateBackground(condition){

    document.body.className = "";

    if(
        condition.includes("sunny") ||
        condition.includes("clear")
    ){
        document.body.classList.add("sunny");
    }

    else if(condition.includes("cloud")){
        document.body.classList.add("cloudy");
    }

    else if(condition.includes("rain")){
        document.body.classList.add("rainy");
    }

    else if(condition.includes("snow")){
        document.body.classList.add("snowy");
    }

    else if(
        condition.includes("thunder") ||
        condition.includes("storm")
    ){
        document.body.classList.add("thunder");
    }
}

function getCurrentLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            (position)=>{

                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                getWeather(`${lat},${lon}`);
            },
            ()=>{
                alert("Location access denied");
            }
        );
    }
}

getWeather("Lahore");