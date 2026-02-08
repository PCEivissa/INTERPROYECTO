//HTMLMASTER

//variables
var verdadero = document.getElementById("verdadero")
var btn = document.querySelectorAll(".btn")
var score = 0


//funcion boton, al presionar da un resultado
btn.forEach((boton) => {
    boton.addEventListener('click', () => {

        let pregunta = boton.closest(".pregunta")

        let mensaje = pregunta.querySelector(".mnsj")

        if (boton.id === 'verdadero') {
            mensaje.innerText = "Correcto!"; //cambia el texto de "mensaje"
            score ++; //añade uno a la variable "score"
        }

        else{
            mensaje.innerText = "Incorrecto!"
        }

        var botondesp = pregunta.querySelectorAll(".btn");
        botondesp.forEach((b) => {
            b.style.pointerEvents = "none";
        });

        document.getElementById("resultado").innerText = score
    });
});


//cambia el display de "resultado"
var resultado = document.querySelector(".resdiv")
var btrs = document.getElementById("btnres")

btrs.addEventListener ('click', () => {
    resultado.style.display = "flex";
    btrs.style.display = "none";
});



