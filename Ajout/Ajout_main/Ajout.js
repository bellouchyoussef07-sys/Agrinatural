fetch("../../Dashboard/Header/header.html")
.then(response => response.text())
.then(data => {

    document.getElementById("header").innerHTML = data;

    const script = document.createElement("script");
    script.src = "../../Dashboard/Header/header.js";
    document.body.appendChild(script);
    

});


fetch("../Recolte/recolte.html")
.then(response => response.text())
.then(data => {

 document.getElementById("recoltes").innerHTML = data;

const script = document.createElement("script");
script.src = "../Recolte/recolte.js";

script.onload = function () {
    initSelects();
};

document.body.appendChild(script);
});


const form = document.getElementById("formdata");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const data = new FormData(form);
    
    const submitter = e.submitter;

    if (submitter && submitter.name) {
        data.append(submitter.name, submitter.value);
    }

    fetch("Back-end/information.php", {
    method: "POST",
    body: data
})
.then(response =>  response.text())
.then(result => {
    console.log("Réponse PHP :", result);

    if (result.trim() === "LIMITE") {
        alert("Impossible d'enregistrer le lot : la surface totale autorisée de 100 hectares serait dépassée.");
    }else{
        alert("Le lot a été enregistré avec succès.");
    }
})
.catch(error => {
    console.error("Erreur Fetch :", error);
});
});


