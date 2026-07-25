<?php

include_once("../../Ajout/Ajout_main/Back-end/connexion.php");
include_once("../../Ajout/Ajout_main/Back-end/class_lot.php");

$Lot = new Lot("", "", "", "", "", "", "", "");

$culture = "";
$mode = "";
$statut = "";

if(isset($_POST["search"])){

    $culture = $_POST["culture"];
    $mode = $_POST["mode"];
   
}

?>

<table>

<thead>

<tr>
    <th>ID Lot</th>
    <th>CNIE</th>
    <th>Culture</th>
    <th>Parcelle</th>
    <th>Date</th>
    <th>Surface</th>
    <th>Plantes</th>
    <th>Mode</th>
    <th>Statut</th>
</tr>

</thead>

<tbody>

<?php

$Lot->affichage_lot($db, $culture, $mode);

?>

</tbody>

</table>

