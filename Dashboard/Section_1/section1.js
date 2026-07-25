






const url =
"https://api.open-meteo.com/v1/forecast?latitude=30.4278&longitude=-9.5981&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_min&timezone=auto";

fetch(url)
.then(response => response.json())

.then(data => {

    // Température
    document.getElementById("temperature").innerHTML =
    Math.round(data.current.temperature_2m) + "°C";

    // Humidité
    document.getElementById("humidity").innerHTML =
    data.current.relative_humidity_2m + "%";

    // Vent
    document.getElementById("wind").innerHTML =
    Math.round(data.current.wind_speed_10m) + " km/h";

    // Ville
    document.getElementById("city").innerHTML = "Agadir, Morocco";

    const code = data.current.weather_code;

    const icon = document.getElementById("icon");

    let weatherText = "";

    if(code == 0){

        weatherText = "ensoleillée";
        icon.src="https://cdn-icons-png.flaticon.com/512/869/869869.png";

    }

    else if(code >= 1 && code <= 3){

        weatherText = "Partiellement nuageux";
        icon.src="https://cdn-icons-png.flaticon.com/512/1163/1163624.png";

    }

    else if(code >= 45 && code <= 48){

        weatherText = "Brouillard";
        icon.src="https://cdn-icons-png.flaticon.com/512/4005/4005901.png";

    }

    else if(code >= 51 && code <= 67){

        weatherText = "pluie";
        icon.src="https://cdn-icons-png.flaticon.com/512/414/414974.png";

    }

    else if(code >= 71 && code <= 77){

        weatherText = "Neige";
        icon.src="https://cdn-icons-png.flaticon.com/512/642/642102.png";

    }

    else if(code >= 80 && code <= 82){

        weatherText = "Pluie forte";
        icon.src="https://cdn-icons-png.flaticon.com/512/414/414974.png";

    }

    else if(code >= 95){

        weatherText = "Orage";
        icon.src="https://cdn-icons-png.flaticon.com/512/1146/1146860.png";

    }

    else{

        weatherText = "Nuageux";
        icon.src="https://cdn-icons-png.flaticon.com/512/414/414825.png";

    }

    // Texte météo
    document.querySelector(".status").innerHTML = weatherText;

    // Température minimale
    document.getElementById("low").innerHTML =
    Math.round(data.daily.temperature_2m_min[0]) + "°C";

})

.catch(error => {

    console.log(error);

});

 dayjs.locale("fr");

function updateClock(){

    const now = dayjs();

    document.getElementById("time").textContent =
        now.format("HH:mm:ss");

    document.getElementById("day").textContent =
        now.format("dddd DD MMMM YYYY");
}

updateClock();

setInterval(updateClock,1000);