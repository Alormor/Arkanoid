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
// Variables that will hold the elements for the ball, paddle, box and lives
var myBall, myPaddle, myBox, myLives;
var intialYSpeed = 2.5, intialXSpeed = 1.5; // Ball's starting speed
var speedY = intialYSpeed, speedX = intialXSpeed, speedUp = 0.5;
var positionYBall, positionXBall;
var positionXPaddle, positionYPaddle;
var positionXBox, positionYBox;

var brickColors = ["darkkhaki", "ivory", "yellow", "hotpink", "darkgoldenrod"];
var brickArray = []; // Variable where the bricks will be stored

var startAnimation; // Flag variable to start the animation once stopped
var lives = 5, lostLives = 0;

// Flag variables to check when more than one key is pressed
var controller = {
    key1: false,
    key2: false,
    key3: false
};

window.onload = ()=>{
    beginGame();
}

function beginGame(){
    startAnimation = true;
    myBox = document.getElementById("box");
    myBall = document.getElementById("ball");
    myPaddle = document.getElementById("paddle");
    myLives = document.getElementById("lives");

    initialPosition(); // Initial postion of ball and paddle
    createBricks(); // Create and display bricks
    generateLives(); // Print lives on the screen
    
    // Interval that checks if the losing condition has been met
    setInterval(()=>{
        if(lives == 0) lose();
    }, 1);

    // Event that ctahces the movement of the paddle
    document.addEventListener("keydown", (e)=>{
        if(lives > 0){
            if(startAnimation)
                if(e.key == "ArrowRight" || e.key == "ArrowLeft"){
                    startAnimation = false;
                    animateGame();
                }
            // Flag variables that check if the keys have been pressed
            if(e.key == "ArrowRight") controller.key1 = true; // Move right
            if(e.key == "ArrowLeft") controller.key2 = true; // Move left
            if(e.key == " ") controller.key3 = true; // Speed up

            if(controller.key1 && positionXPaddle < 500 - myPaddle.offsetWidth){
                if(controller.key3) // Move right + speed
                    positionXPaddle += 10;
                else // Move right
                    positionXPaddle += 5;
            }
            if(controller.key2 && positionXPaddle > 0){
                if(controller.key3) // Move left + speed
                    positionXPaddle -= 10;
                else // Move left
                    positionXPaddle -= 5;
            }
            myPaddle.style.marginLeft = positionXPaddle+"px";
        }
    })

    // Event with flag variable that checks when a key has been released so 
    // two or more keys can be pressed at the same time
    document.addEventListener("keyup", (e) => {
        if(e.key == "ArrowRight") controller.key1 = false;
        if(e.key == "ArrowLeft") controller.key2 = false;
        if(e.key == " ") controller.key3 = false;
    })
}

// Function with the intial position of the ball and paddle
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

// Function that creates and displays the bricks on the screen
function createBricks(){
    for(let i=0; i<5; i++){
        for(let j=0; j<10; j++){
            let div = document.createElement("div");
            div.id = brickColors[i]+"Brick"+j;
            div.style.position = "absolute";
            div.style.height = "13px";
            div.style.width = "48px";
            div.style.marginLeft = 50*j+"px";
            div.style.marginTop = 100+15*i+"px";
            div.style.backgroundColor = brickColors[i];

            myBox.appendChild(div);
            brickArray.push(div);
        }
    }
}

// Small function that prints on screen the lives
function generateLives(){
    myLives.innerHTML = "";

    for(let i=0; i<lives; i++) // Lives remaining
        myLives.innerHTML += "♥";

    for(let i=0; i<lostLives; i++) // Lives lost
        myLives.innerHTML += "♡";
}

// Main game function that animates the ball's movement
function animateGame(){
    let myInterval;
    myInterval = setInterval(() => {
        positionYBall += speedY;
        positionXBall += speedX;
        myBall.style.marginTop = positionYBall+"px"; // Update position in Y axis
        myBall.style.marginLeft = positionXBall+"px"; // Update position in X axis  

        // Variables with the edges of the paddle
        let paddleLeft = myPaddle.getBoundingClientRect().left;
        let paddleRight = myPaddle.getBoundingClientRect().right;
        let paddleTop = myPaddle.getBoundingClientRect().top;

        // Variables with the edges of the ball
        let ballLeft = myBall.getBoundingClientRect().left;
        let ballRight = myBall.getBoundingClientRect().right;
        let ballBottom = myBall.getBoundingClientRect().bottom;
        let ballTop = myBall.getBoundingClientRect().top;

        // If the ball collides with either side of the box, it bounces back
        // to the opposite side
        speedX *= positionXBall + myBall.offsetWidth >= 500 ? -1:
        positionXBall <= 0? -1:1;  

        // If the ball collides with the top of the box, it bounces back down
        speedY *= positionYBall <= 0? -1:1; 

        // If the ball reaches the bottom of the box a live is lost and
        // the positon are reset
        if(positionYBall >= 480){
            lives--;
            lostLives++; // Variable that checks lost lives
            generateLives(); // Update lives
            speedY = intialYSpeed; // Reset to intial speed
            // Reset to intial speed but maintains the direction
            speedX = speedX > 0? intialXSpeed: -1 * intialXSpeed;
            startAnimation = true; // Reset flag variable

            initialPosition();
            clearInterval(myInterval);
        }
         
        // Ball bounce on paddle
        if(ballBottom == paddleTop && 
            (ballRight >= paddleLeft 
            && ballLeft <= paddleRight)){
                // If the ball touches the left half, it bounces to the left
                if(ballRight >= paddleLeft + myPaddle.offsetWidth/2)
                    speedX *= speedX < 0 ? -1: 1;
                // If the ball touches the right half, it bounces to the right
                else if(ballLeft <= paddleRight - myPaddle.offsetWidth/2)
                    speedX *= speedX < 0 ? 1: -1;
                // Increments speed
                if(speedX%5==0)
                    speedX *= speedX < 0 ? -1: 1;
                if(speedY%5==0)
                    speedY *= speedY < 0 ? -1: 1;
                speedX += speedX < 0 ? -1 * speedUp/2: speedUp/2;
                speedY += speedY < 0 ? -1 * speedUp/2: speedUp/2;
                speedY *= -1;
        }

        destroyBricks(ballTop, ballRight, ballLeft, ballBottom);
    }, 1);  
}

// Function that checks if the ball collides with a brick, destroys it
// and bounces back
function destroyBricks(ballTop, ballRight, ballLeft, ballBottom){
    let brickTop;
    let brickBottom;
    let brickLeft;
    let brickRight;

    brickArray.forEach(e => {
        brickTop = e.getBoundingClientRect().top;
        brickBottom = e.getBoundingClientRect().bottom;
        brickLeft = e.getBoundingClientRect().left;
        brickRight = e.getBoundingClientRect().right;
        
        if((ballBottom == brickTop && 
            (ballRight >= brickLeft && 
            ballLeft <= brickRight)) 
            ||
            (ballTop == brickBottom && 
            (ballRight >= brickLeft && 
            ballLeft <= brickRight))){
                speedY *= -1;
                e.remove();
                brickArray.splice(brickArray.indexOf(e), 1);
            }        
    });
}

// Function that creates a div, paragraph and button to reset the game
function lose(){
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
        div.remove();
    });
}

// Function that resets the game
function resetGame(){
    startAnimation = true;
    lives = 5;
    lostLives = false;
    generateLives();

    brickArray.forEach(e => {
        e.remove();
    });
    brickArray = [];
    initialPosition();
    createBricks();
}