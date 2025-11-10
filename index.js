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
var myBall, myPaddle, myBox;;
var speedY = 5, speedX = 1.5;
var positionYBall = 0, positionXBall = 0;
var positionXPaddle = 0, positionYPaddle = 0;
var positionXBox, positionYBox;
var rightSideBox;
var controller = {
    key1: false,
    key2: false,
    key3: false
};

window.onload = ()=>{
    beginGame();
}

function beginGame(){
    let firstTime = false;
    myBall = document.getElementById("ball");
    myPaddle = document.getElementById("paddle");
    myBox = document.getElementById("box");

    initialPosition();
    document.addEventListener("keydown", (e)=>{
        if(!firstTime)
            if(e.key == "ArrowRight" || e.key == "ArrowLeft"){
                firstTime = true;
                animateGame();
            }
        
        if(e.key == "ArrowRight") controller.key1 = true;
        if(e.key == "ArrowLeft") controller.key2 = true;
        if(e.key == " ") controller.key3 = true;

        if(controller.key1 && positionXPaddle < 500 - myPaddle.offsetWidth){
            if(controller.key3)
                positionXPaddle += 10;
            else
                positionXPaddle += 5;
        }
        if(controller.key2 && positionXPaddle > 0){
            if(controller.key3)
                positionXPaddle -= 10;
            else
                positionXPaddle -= 5;
        }
        myPaddle.style.marginLeft = positionXPaddle+"px";
        
    })

    document.addEventListener("keyup", (e) => {
        if(e.key == "ArrowRight") controller.key1 = false;
        if(e.key == "ArrowLeft") controller.key2 = false;
        if(e.key == " ") controller.key3 = false;
    })
}

function initialPosition(){
    myBox.style.marginLeft = "500px";
    myBox.style.marginTop = "40px";

    positionXBall = 240; // (500 - 20) / 2
    positionYBall = 280;
    myBall.style.marginLeft = positionXBall+"px";
    myBall.style.marginTop = positionYBall+"px";

    positionXPaddle = 217; // (500 - 65) / 2
    positionYPaddle = 420;
    myPaddle.style.marginLeft = positionXPaddle+"px";
    myPaddle.style.marginTop = positionYPaddle+"px";
}

function animateGame(){
    let myInterval;
    myInterval = setInterval(() => {
        positionYBall += speedY;
        positionXBall += speedX;
        myBall.style.marginTop = positionYBall+"px";
        myBall.style.marginLeft = positionXBall+"px";

        let paddleLeft = myPaddle.getBoundingClientRect().left;
        let paddleRight = myPaddle.getBoundingClientRect().right;
        let paddleTop = myPaddle.getBoundingClientRect().top;

        let ballLeft = myBall.getBoundingClientRect().left;
        let ballRight = myBall.getBoundingClientRect().right;
        let ballBottom = myBall.getBoundingClientRect().bottom;

        speedY *= positionYBall >= 500 ? -1:
        positionYBall <= 0? -1:1; 

        speedX *= positionXBall + myBall.offsetWidth >= 500 ? -1:
        positionXBall <= 0? -1:1;   

        if(ballBottom == paddleTop && 
            (ballRight >= paddleLeft 
            && ballLeft <= paddleRight)){
            speedY *=-1;
        }
    }, 1);
}
