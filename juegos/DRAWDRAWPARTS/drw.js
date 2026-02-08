//DRAW DRAW JAVASCRIPT

let tool = "pincel";

var lienzos = document.querySelectorAll("canvas");

document.getElementById("pincel").addEventListener("click", () => tool = "pincel");
document.getElementById("goma").addEventListener("click", () => tool = "goma");

//Funcionamiento de los lienzos
lienzos.forEach(canvas => {
    var ctx = canvas.getContext('2d');
    let dibujo = false

    function updateCursor() {
        if (tool === "goma") {
        canvas.style.cursor = "url('./dpimg/erasercursor.png') , auto";   
        } 

        else {
            canvas.style.cursor = "crosshair";
        }
    };

    canvas.addEventListener("mousedown", e => {
        dibujo = true;
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY)
    });

    canvas.addEventListener("mouseup", () => {
        dibujo = false;
        ctx.beginPath();
    });

    canvas.addEventListener("mousemove",e => {
        updateCursor()

        if (!dibujo) return;


        if (tool === "pincel") {
            ctx.lineWidth = 5;
            ctx.lineCap = "round";
            ctx.globalCompositeOperation = "source-over"    
        }

        else {
            ctx.globalCompositeOperation = "destination-out";
            ctx.lineWidth = 20;
        }

        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke ();
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
    });

    

});


//Difuminar imágenes

let imagen = document.querySelectorAll(".imag")

imagen.forEach(img => {
    img.style.filter = "blur(30px)"
});

imagen.forEach(img => {
    img.addEventListener('click', () => {
        img.style.filter = "none"
    });
});

