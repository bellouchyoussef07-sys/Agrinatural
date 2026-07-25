 fetch("../Header/header.html")
        .then(fichier => fichier.text())
        .then(contenu =>{
            document.getElementById("menu").innerHTML=contenu;
        });
const utilisateur = JSON.parse(localStorage.getItem("utilisateur"));

document.getElementById("name").innerHTML = `Bonjour `+utilisateur.nom+` `+utilisateur.prenom+` ,`;



/*--------------------------- Date ---------------------------*/


dayjs.locale("fr");
const date = dayjs().format("dddd D MMMM YYYY");
document.getElementById("date").innerHTML = date ;



/*-------------------------- Graphe chronique 1--------------------------*/

var options = {
    series: [{
        name: "Fruits",
        data: [1200, 1350, 980, 1600, 1320, 800, 400]
    }],

    chart: {
        type: 'bar',
        height: 350,
        toolbar:{
            show:false
        }
    },

    colors:["#ff7a00"],

    plotOptions: {
        bar: {
            borderRadius: 6,
            columnWidth: '35%'
        }
    },

    dataLabels: {
        enabled: false
    },

    xaxis: {
        categories: [
            "Mon",
            "Tue",
            "Wed",
            "Thu",
            "Fri",
            "Sat",
            "Sun"
        ]
    },

    grid:{
        borderColor:"#E5E7EB",
        strokeDashArray:5
    },

    yaxis:{
        max:1600
    }
};

var chart_1 = new ApexCharts(
document.querySelector("#productionChart_1"),
options
);

chart_1.render();


/*------------------------- Graphe circulaire : ---------------------------*/

var options = {

series: [38, 32, 30],

chart: {
    type: 'donut',
    height:300
},

labels:[
"Vegetables",
"Fruits",
"Cereals"
],

colors:[
"#2ECC71",
"#F59E0B",
"#3B82F6"
],

legend:{
    position:"bottom"
},

dataLabels:{
    enabled:false
}

};

var chart = new ApexCharts(
document.querySelector("#cropChart"),
options
);

chart.render();

/*-------------------graphe chronique 2 ---------------------*/

const ctx = document.getElementById("productionChart_2");

new Chart(ctx, {
    type: "line",

    data: {

        labels: ["Jan","Feb","Mar","Apr","May","Jun"],

        datasets: [

            {
                label:"Actual",

                data:[18000,22500,20000,25500,29500,24000],

                borderColor:"#2E8B57",

                backgroundColor:"#2E8B57",

                borderWidth:3,

                tension:.4,

                fill:false,

                pointRadius:5
            },

            {
                label:"Target",

                data:[17500,22300,19800,25200,29200,23800],

                borderColor:"#F5A623",

                backgroundColor:"#F5A623",

                borderDash:[6,6],

                borderWidth:2,

                tension:.4,

                fill:false,

                pointRadius:4
            }

        ]

    },

    options:{

        responsive:true,

        plugins:{
            legend:{
                position:"bottom"
            }
        }

    }

});


const harvest = document.getElementById("harvestChart");

new Chart(harvest,{

    type:"bar",

    data:{

        labels:["W1","W2","W3","W4","W5","W6"],

        datasets:[

            {

                label:"Completed",

                data:[15,18,20,22,21,25],

                backgroundColor:"#2E8B57",

                borderRadius:10,

                barThickness:30

            }

        ]

    },

    options:{

        responsive:true,

        plugins:{
            legend:{
                position:"bottom"
            }
        }

    }

});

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