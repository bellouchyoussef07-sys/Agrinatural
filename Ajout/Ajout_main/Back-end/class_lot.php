<?php


class Lot {
private $Id_lot;
private $CNIE;
private $culture;
private $parcelle;
private $date_repiquage;
private $surface;
private $nb_plante;
private $mode_culture;




public function __construct($lot ,$CNIE, $Culture, $Parcelle, $date , $surface , $plante , $mode){
        
        $this->Id_lot = $lot;
        $this->CNIE = $CNIE;
        $this->culture = $Culture;
        $this->parcelle = $Parcelle;
        $this->date_repiquage = $date;
        $this->surface = $surface;
        $this->nb_plante = $plante;
        $this->mode_culture = $mode;
    } 



public function insertion_lot($pdo){
    
    $sql = "INSERT INTO Lot(ID_Lot, CNIE , culture ,  parcelle , date_repiquage , surface , nb_plantes , mode_culture)
            VALUES (? ,? ,? ,? ,? ,? ,? , ? )";


    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        $this->Id_lot,
        $this->CNIE,
        $this->culture,
        $this->parcelle,
        $this->date_repiquage,
        $this->surface,
        $this->nb_plante,
        $this->mode_culture
    ]);  
    } 

public function Totale_surface($pdo){
    $sql = "SELECT SUM(surface) AS total FROM Lot";

    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    $result = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($result['total'] === null) {
        return 0;
    }
    return (float)$result['total'];
}


public function affichage_lot($pdo, $culture = "", $mode = "")
{
    $sql = "SELECT * FROM Lot WHERE 1=1";

    $params = [];

    if (!empty($culture)) {
        $sql .= " AND culture = ?";
        $params[] = $culture;
    }

    if (!empty($mode)) {
        $sql .= " AND mode_culture = ?";
        $params[] = $mode;
    }

    // Lorsque tu ajouteras la colonne statut dans la base
    

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {

        echo "<tr>";

        echo "<td>".$row["Id_Lot"]."</td>";
        echo "<td>".$row["CNIE"]."</td>";
        echo "<td>".$row["culture"]."</td>";
        echo "<td>".$row["parcelle"]."</td>";
        echo "<td>".$row["date_repiquage"]."</td>";
        echo "<td>".$row["surface"]."</td>";
        echo "<td>".$row["nb_plantes"]."</td>";
        echo "<td>".$row["mode_culture"]."</td>";

        echo "<td><span class='status actif'>Actif</span></td>";

        echo "</tr>";
    }
}

   

}




?>