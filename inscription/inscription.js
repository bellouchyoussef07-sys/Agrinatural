


 let infos = [];
    class Users {
                constructor(firstname,lastname,Email,Password){
                    this.nom = firstname;
                    this.prenom = lastname;
                    this.email = Email;
                    this.password = Password;
                    }
                message_confirm(){
                    document.getElementById("res").innerHTML = `<h1>Welcome `+this.nom+` `+this.prenom +`</h1>`;
                }
                
            }

 document.getElementById("inscrie").onclick = function(){
    let nom = document.getElementById("nom").value;
    let prenom = document.getElementById("prenom").value;
    let email = document.getElementById("Email").value;
    let password = document.getElementById("Password").value;
   



    if(/^[a-zA-Z]+$/.test(nom) && 
       /^[a-zA-Z]+$/.test(prenom) &&
       /^[a-zA-Z0-9.+%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) &&
       password.trim().length >= 8){
            
            let utilisateur = new Users(nom,prenom,email,password);
            utilisateur.message_confirm();
            infos.push(utilisateur);
            localStorage.setItem("utilisateur", JSON.stringify(utilisateur));
            window.location.href ="../Dashboard/Dashboard.html";

    }else{
        window.alert("Erreur ! Votre information est incorrecte ");
    }}
