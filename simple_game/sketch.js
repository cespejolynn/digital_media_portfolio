let ballX = 300;
let ballY = 300;
let ballSize = 40;
let score = 0;
let gameState = "menu";
let pimg;
let limg;

async function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);
  cursor(HAND);
  limg = await loadImage('/assets/ladysit.jpeg');
  pimg = await loadImage('/assets/nosepinky.jpeg');
}



function draw() {
  background(160, 191, 242);

  if (gameState == "menu"){
    menu();
  }
  
  if (gameState == "L1") {
    levelOne();
  }

  if (gameState == "L2") {
    levelTwo();
  }

  textFont('Veranda');
  text("Score: " + score, width / 2, 40);
  
}

function menu(){
  textFont('Veranda');
  rectMode(CENTER)
  rect (width / 2, height / 2, 50, 30);
  text("Start", width / 2, height / 2);
  text("Help me catch my dogs!", width / 2, height / 2 - 40);

}

function mousePressed(){
  if (gameState == "menu") {
    if (mouseX >= width / 2 - 25 &&
       mouseX <= width / 2 + 25 &&
       mouseY >= height / 2 - 15 &&
       mouseY <= height / 2 + 15) 
    {
      gameState = "L1"
    }
  }
}

function levelOne(){

  textFont('Veranda');
  text("Level One", width / 2, height - 20);
  
  let distToBall = dist(ballX, ballY, mouseX, mouseY); 
  if (distToBall < ballSize / 2){
    ballX = random(width);
    ballY = random(height);
    score = score + 1;
  }

  if (score >= 5){
    gameState = "L2";
  }
  
  line(ballX, ballY, mouseX, mouseY);

  imageMode(CENTER);
  image(limg, ballX, ballY, ballSize, ballSize);
}

function levelTwo(){

  textFont('Veranda');
  text("Level Two", width / 2, height - 20);
  
  let distToBall = dist(ballX, ballY, mouseX, mouseY); 
  if (distToBall < ballSize / 2){
    ballX = random(width);
    ballY = random(height);
    score = score + 1;
  }
  
  //line(ballX, ballY, mouseX, mouseY);

  imageMode(CENTER);
  image(pimg, ballX, ballY, ballSize, ballSize);
}