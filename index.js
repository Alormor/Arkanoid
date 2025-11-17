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
var initialYSpeed = 2.5, initialXSpeed = Math.floor(Math.random()*2) == 0 ? 1: -1; // Ball starting speed
var speedY = initialYSpeed, speedX = initialXSpeed, speedUp = 0.5;
var positionYBall, positionXBall;
var positionXPaddle, positionYPaddle;
var positionXBox, positionYBox;

var brickColors = ["darkkhaki", "ivory", "yellow", "hotpink", "darkgoldenrod"];
var brickArray = []; // Variable where the bricks will be stored
var currentDestroyedBricks = 0;

var startAnimation; // Flag variable to start the animation once stopped

var lives = 5, lostLives = 0;

var blockPaddle = false;

// Flag variables to check when more than one key is pressed
var controller = {
    key1: false,
    key2: false,
    key3: false
};

let gameInterval;
let leftInterval;
let rightInterval;
let spaceInterval;

window.onload = ()=>{
    beginGame();
}

function beginGame(){
    brickArray.length = 1;
    startAnimation = true;
    myBox = document.getElementById("box");
    myBall = document.getElementById("ball");
    myPaddle = document.getElementById("paddle");
    myLives = document.getElementById("lives");

    initialPosition(); // Initial postion of ball and paddle
    createBricks(); // Create and display bricks
    generateLives(); // Print lives on the screen

    // Event that catches the movement of the paddle
    document.addEventListener("keydown", (e)=>{
        if(!blockPaddle){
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

// Function with the initial position of the ball and paddle
function initialPosition(){
    myBox.style.marginLeft = "500px";
    myBox.style.marginTop = "40px";

    positionXBall = (myBox.offsetWidth - myBall.offsetWidth)/2;
    positionYBall = 200;
    myBall.style.marginLeft = positionXBall+"px";
    myBall.style.marginTop = positionYBall+"px";

    positionXPaddle = (myBox.offsetWidth - myPaddle.offsetWidth)/2;
    positionYPaddle = 440;
    myPaddle.style.marginLeft = positionXPaddle+"px";
    myPaddle.style.marginTop = positionYPaddle+"px";
    playAudio(4);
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
    gameInterval = setInterval(() => {
        positionYBall += speedY;
        positionXBall += speedX;
        myBall.style.marginTop = positionYBall+"px"; // Update position in Y axis
        myBall.style.marginLeft = positionXBall+"px"; // Update position in X axis  

        // Variables with the edges of the paddle
        let paddleRect = myPaddle.getBoundingClientRect();
        let paddleLeft = paddleRect.left;
        let paddleRight = paddleRect.right;
        let paddleTop = paddleRect.top;

        // Variables with the edges of the ball
        let ballRect = myBall.getBoundingClientRect();
        let ballLeft = ballRect.left;
        let ballRight = ballRect.right;
        let ballBottom = ballRect.bottom;
        let ballTop = ballRect.top;

        let ballCoords = [
            [ballLeft, ballTop], [ballRight, ballTop],
            [ballLeft, ballBottom], [ballRight, ballBottom]
        ]

        // If the ball collides with either side of the box, it bounces back
        // to the opposite side
        if(positionXBall + myBall.offsetWidth >= 500){
            playAudio(1);
            speedX *= -1;
            positionXBall = 500 - myBall.offsetWidth; // Repositions the ball at right border
        }
        if(positionXBall <= 0){
            playAudio(1);
            speedX *= -1;
            positionXBall = 0; // Repositions the ball at left border
        }

        // If the ball collides with the top of the box, it bounces back down
        if(positionYBall <= 0){
            playAudio(1);
            speedY *= -1;
            positionYBall = 0; // Repositions the ball at top border
        }

        // If the ball reaches the bottom of the box a live is lost and
        // the positon are reset
        if(positionYBall >= 480){
            lives--;
            lostLives++; // Variable that checks lost lives
            generateLives(); // Update lives
            speedY = initialYSpeed; // Reset to initial speed
            
            // Reset to initial speed but maintains the direction
            speedX = initialXSpeed < 0 ?
                speedX > 0? -1 * initialXSpeed: initialXSpeed:
            speedX > 0? initialXSpeed: -1 * initialXSpeed;
            
            startAnimation = true; // Reset flag variable
            currentDestroyedBricks = 0;

            clearInterval(gameInterval);
            if(lives == 0) lose();

            if(lives != 0){
                playAudio(3);
                blockPaddle = true;
                setTimeout(() => {
                    initialPosition();
                    blockPaddle = false;
                }, 1000);
            }

        }
         
        // Ball bounce on paddle
        if ((ballBottom >= paddleTop &&
            ballTop < paddleTop + myPaddle.offsetHeight &&
            ballRight >= paddleLeft &&
            ballLeft <= paddleRight)) {
            positionYBall = myPaddle.offsetTop - myBall.offsetHeight;

            let paddleWidth = myPaddle.offsetWidth;

            // Ball center in X axis
            let ballCenterX = ballLeft + (myBall.offsetWidth / 2);

            // Place in the paddle where it hit
            let relativeX = ballCenterX - paddleLeft;

            // Turn it into percentage
            let impactPercent = (relativeX / paddleWidth) * 100;

            // Left section
            if(impactPercent < 5) speedX = -3;
            else if(impactPercent < 10) speedX = -2.5;
            else if(impactPercent < 15) speedX = -2.25;
            else if(impactPercent < 20) speedX = -2;
            else if(impactPercent < 25) speedX = -1.75;
            else if(impactPercent < 30) speedX = -1.5;
            else if(impactPercent < 35) speedX = -1.25;
            else if(impactPercent < 40) speedX = -1;
            else if(impactPercent < 45) speedX = -0.5;
            else if(impactPercent < 48) speedX = -0.1;

            // Center section
            else if(impactPercent < 52) speedX = 0;

            // Right section
            else if(impactPercent < 55) speedX = 0.1;
            else if(impactPercent < 60) speedX = 0.5;
            else if(impactPercent < 65) speedX = 1;
            else if(impactPercent < 70) speedX = 1.25;
            else if(impactPercent < 75) speedX = 1.5;
            else if(impactPercent < 80) speedX = 1.75;
            else if(impactPercent < 85) speedX = 2;
            else if(impactPercent < 90) speedX = 2.25;
            else if(impactPercent < 95) speedX = 2.5;
            else speedX = 3;

            // Speed ball up in Y axis
            speedY *= -1;

            playAudio(1);
        }
        
        destroyBricks(ballCoords, ballTop, ballRight, ballLeft, ballBottom);
    }, 1);  
}

// Function that checks if the ball collides with a brick, destroys it
// and bounces back
function destroyBricks(ballCoords, ballTop, ballRight, ballLeft, ballBottom){
    let brickTop;
    let brickBottom;
    let brickLeft;
    let brickRight;

    brickArray.forEach(e => {
        let brickTouch = false;
        brickRect = e.getBoundingClientRect();
        brickTop = brickRect.top;
        brickBottom = brickRect.bottom;
        brickLeft = brickRect.left;
        brickRight = brickRect.right;

        for(let i=0; i<ballCoords.length && !brickTouch; i++){
            cBX = ballCoords[i][0];
            cBY = ballCoords[i][1];

            if(cBX >= brickLeft && cBX <= brickRight &&
                cBY >= brickTop && cBY <= brickBottom){
                    brickTouch = true;

                    let overlapTop = ballBottom - brickTop; // How much the ball has inserted itself into the brick from the top
                    let overlapBottom = brickBottom - ballTop; // How much the ball has inserted itself into the brick from the bottom
                    let overlapLeft = ballRight - brickLeft; // How much the ball has inserted itself into the brick from the left
                    let overlapRight = brickRight - ballLeft; // How much the ball has inserted itself into the brick from the right

                    let minOverlap = Math.min(overlapTop, overlapBottom, overlapLeft, overlapRight); // We get the lowest

                    if (minOverlap == overlapTop || minOverlap == overlapBottom)
                        speedY *= -1;
                    else
                        speedX *= -1;

                    currentDestroyedBricks++;
                    if(currentDestroyedBricks % 3 === 0){
                        if(speedY < 0){
                            speedY -= speedUp; // más negativo → más rápido hacia arriba
                        } else {
                            speedY += speedUp; // más positivo → más rápido hacia abajo
                        }
                    }
                    playAudio(2);
                    e.remove();
                    brickArray.splice(brickArray.indexOf(e), 1);
                    if(brickArray.length == 1) victory();
            } 
        }       
    });
}

function playAudio(e) {
    let sound = "sounds/"+e+".mp3";
    let audio = new Audio(sound);
    let promise = audio.play();

    // Caught promise for chrome
    if(promise !== undefined){
        promise.then(() => {

        }).catch(error => {});
    }
}

function victory(){
    clearInterval(gameInterval);
    
    let div = document.createElement("div");
    div.style.position = "absolute";
    div.style.width = "300px";
    div.style.height = "300px";
    div.style.marginLeft = "600px";
    div.style.marginTop = "100px";
    div.style.backgroundColor = "rgb(240, 128, 128, 0.5)";
    div.style.border = "5px solid firebrick";
    div.style.borderRadius = "15%";
    document.body.appendChild(div);

    let p = document.createElement("p");
    p.innerHTML = "You've won!";
    p.style.color = "darkorchid"
    div.appendChild(p);

    let btn = document.createElement("button");
    btn.innerHTML = "Play again";
    div.appendChild(btn);
    playAudio(9);

    btn.addEventListener("click", (e) =>{
        resetGame();
        div.remove();
    });    
}

// Function that creates a div, paragraph and button to reset the game
function lose(){
    let div = document.createElement("div");
    div.style.position = "absolute";
    div.style.width = "300px";
    div.style.height = "300px";
    div.style.marginLeft = "600px";
    div.style.marginTop = "100px";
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
    playAudio(11);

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