fetch("table.php")
.then(response => response.text())
.then(data => {

    document.getElementById("tbodyLot").innerHTML = data;

});