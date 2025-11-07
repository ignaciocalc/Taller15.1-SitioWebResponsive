const 
   opciones = document.getElementById("opciones"),
   menubtn = document.getElementById("menu"),
   menuOpciones = document.getElementById("listOpciones");

opciones.addEventListener("click", function(){
   menuOpciones.classList.toggle("d-none");
})

menubtn.addEventListener("click", function(){
   menuOpciones.classList.add("d-none")
})