<?php


class producteur{
    private $name;
    private $numero;
    private $CNIE;
    private $Adress;

    public function __construct($CNIE ,$nom, $phone , $adress )
    {   $this-> CNIE = $CNIE;
        $this-> name = $nom;
        $this-> numero = $phone;
        $this-> Adress = $adress;
    }

    public function insertion_producteur($pdo){
        
        $sql = ("INSERT INTO producteur(CNIE,nom,phone,adress)
                             VALUES (?,?,?,?)");
        
        $stmt = $pdo->prepare($sql);

        $stmt->execute([
            $this->CNIE,
            $this->name,
            $this->numero,
            $this->Adress
        ]);
        

    }


    public function producteur_existe($pdo){
        $sql = "SELECT CNIE FROM producteur WHERE CNIE = ?";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([$this->CNIE]);

        $producteurExiste = $stmt->fetch(PDO::FETCH_ASSOC);

        if($producteurExiste){
                return true; //le producteur existe
        }else{
                return false;
    }
    }


    
}



?>