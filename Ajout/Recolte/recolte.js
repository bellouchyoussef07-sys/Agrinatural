function initSelects() {

    const selects = document.querySelectorAll(".Select");

    console.log("Nombre de select :", selects.length);

    selects.forEach(function(select) {

        select.addEventListener("change", function() {

            this.classList.add("selected");

            console.log("Valeur choisie :", this.value);

        });

    });

}

