let hamburger=document.getElementById("hamburgerid");
let navmenu=document.getElementById("navmenu");

 hamburger.addEventListener("click",function(){
    hamburger.classList.toggle("active")
    navmenu.classList.toggle("active")
 
 });