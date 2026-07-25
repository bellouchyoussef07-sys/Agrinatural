fetch("../Header/header.html")
.then(response => response.text())
.then(data => {

    document.getElementById("header").innerHTML = data;

    const script = document.createElement("script");
    script.src = "../Header/header.js";
    document.body.appendChild(script);

});


fetch("../Section_1/section1.html")
.then(response => response.text())
.then(data => {

    document.getElementById("section_1").innerHTML = data;

    const script = document.createElement("script");
    script.src = "../Section_1/section1.js";
    document.body.appendChild(script);

    

});

fetch("../Section_2/section2.html")
.then(response => response.text())
.then(data =>{
    document.getElementById("section_2").innerHTML = data;

    const script = document.createElement("script");
    script.src = "../Section_2/section2.js";
    document.body.appendChild(script);
});