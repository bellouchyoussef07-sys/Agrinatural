<?php
$user ="root" ;
$password = "";
$DSN = "mysql:host=localhost;dbname=agrinatural";

try{
    $db = new PDO($DSN , $user , $password);
}catch(PDOException $e){
    echo "Erreur !".$e -> getMessage()."<br>";
    die();
}
?>