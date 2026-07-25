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