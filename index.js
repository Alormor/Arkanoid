// 🧱 PROJECT: ARKANOID DOM
/*
    🎯 Main Objective
    Develop an Arkanoid minigame using HTML, CSS and JavaSCript, where the 
    player controls a bar that bounces a ball which destroys blocks dsipalyed
    on the screen

    The goal is to break all blocks without letting the ball fall to the pit.

    🧩 Functional requirements
    Área de juego

    Debe existir un contenedor <div> que represente el escenario del juego.
    Dentro del contenedor se mostrarán:
    La pelota (elemento circular).
    La barra del jugador (rectángulo).
    Los bloques (múltiples elementos organizados en filas).
    Movimiento del jugador

    La barra se mueve horizontalmente usando las teclas de flecha izquierda y derecha.
    La barra no puede salir del área del juego.
    Movimiento de la pelota

    La pelota se mueve automáticamente al iniciar el juego.
    Rebota en los bordes del contenedor y en la barra.
    Si la pelota toca el borde inferior, el jugador pierde una vida o el juego termina.
    Colisión con bloques

    Cuando la pelota toca un bloque:
    El bloque desaparece (se elimina del DOM o se cambia su clase).
    La pelota rebota.
    Se suman puntos al marcador.
    Marcador

    Muestra la cantidad de puntos o bloques destruidos.
    Opcional: mostrar vidas restantes.
    Condiciones de victoria o derrota

    El jugador gana al destruir todos los bloques.
    El jugador pierde si la pelota toca el borde inferior.

    1.- Mueve la bola
    2.- Rebote en escenario
    3.- Borde inferior no rebota -1 vida
    4.- Barra + mover barra
    5.- Detectar choque con barra + bloques
*/
var myBall, myBar;
var speedY = 5, speedX = 1;
var positionYBall = 0, positionXBall = 0;
var positionXBar = 0;


window.onload = ()=>{
    beginGame();
}

function beginGame(){
    animateGame();
    myBar = document.getElementById("bar");
    document.addEventListener("keydown", (e)=>{
        if(e.key == "ArrowRight" && positionXBar < 500){
            positionXBar += 10;
            myBar.style.marginLeft = positionXBar+"px";
        }
        if(e.key == "ArrowLeft" && positionXBar > 0){
            positionXBar -= 10;
            myBar.style.marginLeft = positionXBar+"px";
        }
    })
}


function animateGame(){
    let myInterval;
    myBall = document.getElementById("ball");
    myInterval = setInterval(() => {
        positionYBall += speedY;
        positionXBall += speedX;
        myBall.style.marginTop = positionYBall+"px";
        myBall.style.marginLeft = positionXBall+"px";

        speedY *= positionYBall >= 500 ? -1:
        positionYBall <= 0? -1:1; 

        speedX *= positionXBall >= 500 ? -1:
        positionXBall <= 0? -1:1;
        
        if(positionYBall == myBar.getBoundingClientRect().top && 
            (positionXBall >= positionXBar 
            && positionXBall <= positionXBar+myBar.offsetWidth)){
            speedY *=-1;
        }
 
    }, 1);
}
