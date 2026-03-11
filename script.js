function mensaje(){
alert("Practica 15 minutos al día para mejorar en guitarra");
}

function cambiarColor(){
document.body.style.backgroundColor = "lightyellow";
}

function agregar(){

let tarea = document.getElementById("tarea").value;

let li = document.createElement("li");
li.textContent = tarea;

document.getElementById("lista").appendChild(li);

}

function validar(){

let nombre = document.getElementById("nombre").value;

if(nombre === ""){
alert("El nombre es obligatorio");
return false;
}

}