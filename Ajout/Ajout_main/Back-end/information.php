<?php
include_once("connexion.php");
include_once("class_producer.php");
include_once("class_lot.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = $_POST["nom"];
    $phone = $_POST["telephone"];
    $CNIE = $_POST["CNIE"];
    $adress = $_POST["adress"];

    $Id_lot = $_POST["id_lot"];
    $culture = $_POST["culture"];
    $parcelle = $_POST["parcelle"];
    $date_repiquage = $_POST["date"];
    $surface = $_POST["surface"];
    $nb_plante = $_POST["plantes"];
    $mode_culture = $_POST["mode"];

$Users = new producteur($CNIE, $name, $phone, $adress);

$Lot = new Lot($Id_lot, $CNIE, $culture, $parcelle, $date_repiquage, $surface, $nb_plante, $mode_culture);

$total = $Lot->Totale_surface($db);

if (($total + $surface) <= 100) {

if(!$Users->producteur_existe($db)){
        // Le producteur n'existe pas
    $Users->insertion_producteur($db);
}

 $Lot->insertion_lot($db);
}else{
    echo "LIMITE";
    exit;
}

}

echo "Test réussi";




?>