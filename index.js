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
var myBall, myPaddle, myBox, myLives;
var intialYSpeed = 2.5, intialXSpeed = 1.5;
var speedY = intialYSpeed, speedX = intialXSpeed, speedUp = 0.5;
var positionYBall, positionXBall;
var positionXPaddle, positionYPaddle;
var positionXBox, positionYBox;

var blockColors = ["darkkhaki", "ivory", "yellow", "hotpink", "darkgoldenrod"];
var blockArray = [];
var savedBlocks = [];

var firstTime, lives = 5, lostLives = 0;

var controller = {
    key1: false,
    key2: false,
    key3: false
};

window.onload = ()=>{
    beginGame();
}

function beginGame(){
    firstTime = true;
    myBox = document.getElementById("box");
    myBall = document.getElementById("ball");
    myPaddle = document.getElementById("paddle");
    myLives = document.getElementById("lives");
    
    for(let i=0; i<lives; i++)
        myLives.innerHTML += "♥";

    initialPosition();
    createBlocks();
    
    document.addEventListener("keydown", (e)=>{
        if(lives > 0){
            if(firstTime)
                if(e.key == "ArrowRight" || e.key == "ArrowLeft"){
                    firstTime = false;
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

        }else if(lives == 0){
            lives--;
            let div = document.createElement("div");
            div.style.position = "absolute";
            div.style.width = "300px";
            div.style.height = "300px";
            div.style.marginLeft = "600px";
            div.style.marginTop = "-400px";
            div.style.backgroundColor = "rgb(240, 128, 128, 0.5)";
            div.style.border = "5px solid firebrick";
            div.style.borderRadius = "15%";
            document.body.appendChild(div);

            let p = document.createElement("p");
            p.innerHTML = "You've lost";
            p.style.color = "darkorchid"
            div.appendChild(p);

            let btn = document.createElement("button");
            btn.innerHTML = "Retry";
            div.appendChild(btn);

            btn.addEventListener("click", (e) =>{
                resetGame();
                div.remove()
            })
        }     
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
    positionYBall = 250;
    myBall.style.marginLeft = positionXBall+"px";
    myBall.style.marginTop = positionYBall+"px";

    positionXPaddle = 217; // (500 - 65) / 2
    positionYPaddle = 420;
    myPaddle.style.marginLeft = positionXPaddle+"px";
    myPaddle.style.marginTop = positionYPaddle+"px";
}

function createBlocks(){
    for(let i=0; i<5; i++){
        for(let j=0; j<10; j++){
            let div = document.createElement("div");
            div.id = blockColors[i]+"Block"+j;
            div.style.position = "absolute";
            div.style.height = "13px";
            div.style.width = "48px";
            div.style.marginLeft = 50*j+"px";
            div.style.marginTop = 100+15*i+"px";
            div.style.backgroundColor = blockColors[i];

            myBox.appendChild(div);
            blockArray.push(div);
        }
    }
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
        let ballTop = myBall.getBoundingClientRect().top;

        speedY *= positionYBall <= 0? -1:1; 

        if(positionYBall >= 500){
            lives--;
            lostLives++;
            speedY = intialYSpeed;
            speedX = speedX > 0? intialXSpeed: -1 * intialXSpeed;
            myLives.innerHTML = ""
            for(let i=0; i<lives; i++)
                myLives.innerHTML += "♥";
            for(let i=0; i<lostLives; i++)
                myLives.innerHTML += "♡";

            firstTime = true;
            initialPosition();
            clearInterval(myInterval);
        }
        speedX *= positionXBall + myBall.offsetWidth >= 500 ? -1:
        positionXBall <= 0? -1:1;   

        if(ballBottom == paddleTop && 
            (ballRight >= paddleLeft 
            && ballLeft <= paddleRight)){
                if(ballRight >= paddleLeft + myPaddle.offsetWidth/2)
                    speedX *= speedX < 0 ? -1: 1;
                else if(ballLeft <= paddleRight - myPaddle.offsetWidth/2)
                    speedX *= speedX < 0 ? 1: -1;
                if(speedX%5==0)
                    speedX *= speedX < 0 ? -1: 1;
                if(speedY%5==0)
                    speedY *= speedY < 0 ? -1: 1;
                speedX +=  speedX < 0 ? -1 * speedUp/2: speedUp/2;
                speedY +=  speedY < 0 ? -1 * speedUp/2: speedUp/2;
                speedY *=-1;
        }

        destroyBlocks(ballTop, ballRight, ballLeft, ballBottom);
    }, 1);
}

function destroyBlocks(ballTop, ballRight, ballLeft, ballBottom){
    let blockTop;
    let blockBottom;
    let blockLeft;
    let blockRight;

    blockArray.forEach(e => {
        blockTop = e.getBoundingClientRect().top;
        blockBottom = e.getBoundingClientRect().bottom;
        blockLeft = e.getBoundingClientRect().left;
        blockRight = e.getBoundingClientRect().right;
        
        if((ballBottom == blockTop && 
            (ballRight >= blockLeft && 
            ballLeft <= blockRight)) 
            ||
            (ballTop == blockBottom && 
            (ballRight >= blockLeft && 
            ballLeft <= blockRight))){
                speedY *= -1;
                e.remove();
                blockArray.splice(blockArray.indexOf(e), 1);

            }        
    });
}

function resetGame(){
    firstTime = true;
    lives = 5;
    lostLives = false;
    myLives.innerHTML = "";
    for(let i=0; i<lives; i++)
        myLives.innerHTML += "♥";

    blockArray.forEach(e => {
        e.remove();
    });
    blockArray = [];
    initialPosition();
    createBlocks();
}