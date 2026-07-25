console.log("list.js est chargée");

fetch("../../Dashboard/Header/header.html")
.then(response => response.text())
.then(data =>{
    document.getElementById("header").innerHTML = data ;

    const script = document.createElement("script");
    script.src = "../../Dashboard/Header/header.js";
    document.body.appendChild(script);
});










