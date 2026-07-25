const menu_btn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");
const menu_quitter = document.getElementById("menu-quitter");


menu_btn.onclick = function(){
    menu.classList.add("Active");
    overlay.classList.add("Active");
    menu_btn.classList.add("hidden");
    
}

overlay.onclick = function() {
    overlay.classList.remove("Active");
    menu.classList.remove("Active");
    menu_btn.classList.remove("hidden");
}


menu_quitter.onclick = function() {
    menu.classList.remove("Active");
    overlay.classList.remove("Active");
    menu_btn.classList.remove("hidden");

}
