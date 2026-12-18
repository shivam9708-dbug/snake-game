const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const statusText =document.getElementById("status");

const restartButton = document.getElementById("restartButton");

const scoreElement = document.getElementById("score");

let snake= [
    { x: 200, y:200},
    { x: 180, y:200 },
    { x: 160, y:200 },
];

let food = {
    x: 300,
    y: 200
};

let score = 0;

let gameRunning = true;

let dx = 20;
let dy = 0;


function drawSnakePart(part, index) {
    ctx.fillStyle = index === 0 ? "limegreen" : "green";
    ctx.strokeStyle = "white";

    ctx.fillRect(part.x, part.y, 20, 20);
    ctx.strokeRect(part.x, part.y, 20, 20);
}

function drawSnake() {
    snake.forEach(drawSnakePart);
}

function drawFood() {
    ctx.fillStyle ="red";
    ctx.strokeStyle="darkred";

    ctx.fillRect(food.x, food.y, 20, 20);
    ctx.strokeRect(food.x, food.y, 20, 20);
}

function randomGridPosition(max) {
    return Math.floor(Math.random() * (max / 20)) * 20;
}

function createFood() {
    let newX;
    let newY;

    do{
    
        newX = randomGridPosition(canvas.width);
        newY = randomGridPosition(canvas.height);
    } while (newX === food.x && newY === food.y);

    food ={
        x: newX,
        y: newY
    };
    
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function advanceSnake() {
    const newHead = {
        x: snake[0].x + dx,
        y: snake[0].y + dy    
    };

    snake.unshift(newHead);
    

    const ateFood = 
    newHead.x === food.x &&
    newHead.y === food.y;

    if(ateFood) {
        score +=10;

        scoreElement.textContent = score;
        statusText.textContent = "Food eaten!";
        createFood();
    } else {
        snake.pop();
    }

}

function didGameEnd() {
    const head = snake[0];

    const hitLeftWall = head.x<0;
    const hitRightWall = head.x >= canvas.width;
    const hitTopWall = head.y < 0;
    const hitBottomWall = head.y >= canvas.height;

    if(
        hitLeftWall ||
        hitBottomWall ||
        hitRightWall ||
        hitRightWall ) { 
            return true;

        }

    for (let i = 1; i< snake.length; i++) {
        const hitBody = 
        head.x === snake[i].x &&
        head.y === snake[i].y;

        if(hitBody) {
            return true;

        }
    }
    return false;

}

function restartGame() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 },
    ];

    food = {
        x: 300,
        y: 200
    };

    dx = 20;
    dy = 0;

    score = 0;
    scoreElement.textContent = score;

    gameRunning = true;
    restartButton.hidden = true;
    statusText.textContent = "Use the arrow keys to move!";

    gameLoop();
}

function gameLoop() {
    if(!gameRunning) {
        return;
    }
    clearCanvas();
    advanceSnake();

    if(didGameEnd()) {
        gameRunning = false;
        statusText.textContent = "Game Over!";
        restartButton.hidden = false;
        return;
    }
    drawFood();
    drawSnake();

    setTimeout(gameLoop, 150);

}
function changeDirection(event) {
    const keyPressed = event.key;

    const goingUp = dy === -20;
    const goingDown = dy === 20;
    const goingLeft = dx === -20;
    const goingRight = dx === 20;

    if(keyPressed === "ArrowLeft" && !goingRight) {
        dx= -20;
        dy = 0;
    }

    if(keyPressed === "ArrowUp" && !goingDown) {
        dx = 0;
        dy = -20;
    }

    if(keyPressed === "ArrowRight" && !goingLeft) {
        dx = 20;
        dy = 0;
    }

    if(keyPressed ==="ArrowDown" && !goingUp) {
        dx = 0;
        dy = 20;
    }
}
document.addEventListener("keydown", changeDirection);
gameLoop();
statusText.textContent = "Use the arrow keys to move!";
restartButton.addEventListener("click", restartGame);