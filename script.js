const apiKey = "18c11a0da47e47eda94115118261706";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter") getWeather(cityInput.value);
});

/* ── CUSTOM SVG ICONS ── */
function getWeatherIcon(condition){
    const c = condition.toLowerCase();

    if(c.includes("sunny") || (c.includes("clear") && !c.includes("night"))){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-sun">
          <g transform="translate(50,50)">
            <g class="ray">
              <line x1="0" y1="-36" x2="0" y2="-28" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="25.5" y1="-25.5" x2="19.8" y2="-19.8" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="36" y1="0" x2="28" y2="0" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="25.5" y1="25.5" x2="19.8" y2="19.8" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="0" y1="36" x2="0" y2="28" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="-25.5" y1="25.5" x2="-19.8" y2="19.8" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="-36" y1="0" x2="-28" y2="0" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
              <line x1="-25.5" y1="-25.5" x2="-19.8" y2="-19.8" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/>
            </g>
            <circle r="18" fill="#FFD700"/>
            <circle r="14" fill="#FFA500"/>
          </g>
        </svg>`;
    }

    if(c.includes("clear") && c.includes("night")){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path class="icon-moon" d="M55,20 A28,28 0 1,0 55,80 A20,20 0 1,1 55,20Z"
            fill="#FFEAA0" stroke="#FFD700" stroke-width="1.5"/>
          <circle cx="72" cy="18" r="3" fill="white" opacity="0.8"/>
          <circle cx="80" cy="40" r="2" fill="white" opacity="0.6"/>
          <circle cx="65" cy="12" r="1.5" fill="white" opacity="0.7"/>
        </svg>`;
    }

    if(c.includes("partly") || c.includes("overcast")){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-cloud">
          <circle cx="35" cy="35" r="16" fill="#FFD700" opacity="0.9"/>
          <g class="cloud-body">
            <ellipse cx="58" cy="62" rx="28" ry="18" fill="white" opacity="0.95"/>
            <ellipse cx="44" cy="66" rx="18" ry="14" fill="white" opacity="0.95"/>
            <ellipse cx="70" cy="66" rx="16" ry="13" fill="white" opacity="0.95"/>
            <ellipse cx="58" cy="58" rx="18" ry="13" fill="white" opacity="0.95"/>
          </g>
        </svg>`;
    }

    if(c.includes("cloud") || c.includes("fog") || c.includes("mist") || c.includes("haze")){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-cloud">
          <g class="cloud-body">
            <ellipse cx="50" cy="58" rx="34" ry="22" fill="white" opacity="0.9"/>
            <ellipse cx="34" cy="62" rx="22" ry="16" fill="white" opacity="0.9"/>
            <ellipse cx="66" cy="62" rx="20" ry="16" fill="white" opacity="0.9"/>
            <ellipse cx="50" cy="48" rx="22" ry="16" fill="white" opacity="0.9"/>
            <ellipse cx="28" cy="48" rx="16" ry="11" fill="rgba(255,255,255,0.6)"/>
          </g>
        </svg>`;
    }

    if(c.includes("rain") || c.includes("drizzle") || c.includes("shower")){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-rain">
          <g class="cloud-body">
            <ellipse cx="50" cy="44" rx="30" ry="18" fill="rgba(180,200,230,0.95)"/>
            <ellipse cx="36" cy="48" rx="18" ry="14" fill="rgba(180,200,230,0.95)"/>
            <ellipse cx="64" cy="48" rx="16" ry="13" fill="rgba(180,200,230,0.95)"/>
          </g>
          <line class="drop" x1="36" y1="68" x2="32" y2="80" stroke="#5B9BD5" stroke-width="3" stroke-linecap="round"/>
          <line class="drop" x1="50" y1="68" x2="46" y2="80" stroke="#5B9BD5" stroke-width="3" stroke-linecap="round"/>
          <line class="drop" x1="64" y1="68" x2="60" y2="80" stroke="#5B9BD5" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
    }

    if(c.includes("snow") || c.includes("sleet") || c.includes("blizzard")){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-snow">
          <g class="cloud-body">
            <ellipse cx="50" cy="42" rx="30" ry="18" fill="rgba(210,230,250,0.95)"/>
            <ellipse cx="36" cy="46" rx="18" ry="14" fill="rgba(210,230,250,0.95)"/>
            <ellipse cx="64" cy="46" rx="16" ry="13" fill="rgba(210,230,250,0.95)"/>
          </g>
          <text class="flake" x="31" y="76" font-size="14" fill="white" text-anchor="middle">❄</text>
          <text class="flake" x="50" y="78" font-size="14" fill="white" text-anchor="middle">❄</text>
          <text class="flake" x="69" y="76" font-size="14" fill="white" text-anchor="middle">❄</text>
        </svg>`;
    }

    if(c.includes("thunder") || c.includes("storm")){
        return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-thunder">
          <g class="cloud-body">
            <ellipse cx="50" cy="42" rx="30" ry="18" fill="rgba(80,90,110,0.95)"/>
            <ellipse cx="36" cy="46" rx="18" ry="14" fill="rgba(80,90,110,0.95)"/>
            <ellipse cx="64" cy="46" rx="16" ry="13" fill="rgba(80,90,110,0.95)"/>
          </g>
          <polygon class="bolt" points="54,58 46,72 52,72 46,86 60,68 53,68 60,58"
            fill="#FFE030" stroke="#FFD700" stroke-width="0.5"/>
        </svg>`;
    }

    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="icon-cloud">
      <g class="cloud-body">
        <ellipse cx="50" cy="55" rx="34" ry="22" fill="rgba(255,255,255,0.85)"/>
        <ellipse cx="36" cy="59" rx="22" ry="16" fill="rgba(255,255,255,0.85)"/>
        <ellipse cx="64" cy="59" rx="20" ry="16" fill="rgba(255,255,255,0.85)"/>
        <ellipse cx="50" cy="46" rx="20" ry="14" fill="rgba(255,255,255,0.85)"/>
      </g>
    </svg>`;
}

function setWeatherIcon(conditionText){
    const iconDiv = document.getElementById("weatherIconCustom");
    iconDiv.innerHTML = getWeatherIcon(conditionText);
    iconDiv.style.display = "flex";
}

/* ── FETCH WEATHER ── */
async function getWeather(city){
    if(!city){ alert("Enter a city name"); return; }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try{
        const response = await fetch(url);
        const data = await response.json();

        if(data.error){ alert(data.error.message); return; }

        document.getElementById("cityName").innerText =
            `${data.location.name}, ${data.location.country}`;

        animateTemperature(data.current.temp_c);

        const conditionText = data.current.condition.text;
        document.getElementById("condition").innerText = conditionText;
        document.getElementById("humidity").innerText  = data.current.humidity + "%";
        document.getElementById("wind").innerText      = data.current.wind_kph + " km/h";
        document.getElementById("feelslike").innerText = data.current.feelslike_c + "°C";
        document.getElementById("uv").innerText        = data.current.uv;

        setWeatherIcon(conditionText);
        updateBackground(conditionText.toLowerCase());
    }
    catch(error){
        alert("Unable to fetch weather data");
        console.log(error);
    }
}

/* ── TEMPERATURE ANIMATION ── */
function animateTemperature(temp){
    let count = 0;
    const interval = setInterval(() => {
        document.getElementById("temperature").innerText = Math.round(count) + "°C";
        count += temp / 20;
        if(count >= temp){
            document.getElementById("temperature").innerText = temp + "°C";
            clearInterval(interval);
        }
    }, 30);
}

/* ── BACKGROUND ── */
function updateBackground(condition){
    document.body.className = "";
    if(condition.includes("sunny") || condition.includes("clear")){
        document.body.classList.add("sunny");
    } else if(condition.includes("cloud") || condition.includes("fog") ||
              condition.includes("mist") || condition.includes("haze")){
        document.body.classList.add("cloudy");
    } else if(condition.includes("rain") || condition.includes("drizzle") ||
              condition.includes("shower")){
        document.body.classList.add("rainy");
    } else if(condition.includes("snow") || condition.includes("sleet")){
        document.body.classList.add("snowy");
    } else if(condition.includes("thunder") || condition.includes("storm")){
        document.body.classList.add("thunder");
    }
}

/* ── GEOLOCATION ── */
function getCurrentLocation(){
    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
            (position) => {
                getWeather(`${position.coords.latitude},${position.coords.longitude}`);
            },
            () => { alert("Location access denied"); }
        );
    }
}

getWeather("Lahore");