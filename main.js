console.log("Hello, World!");

let userName = prompt("What's your name?");
console.log("Hello, " + userName);

let letters = userName.split("");
let index = 0;

let circleSize = 80; 
let spacing = 60; 

let lastX = null;
let lastY = null;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(245);

  textAlign(CENTER, CENTER);
  textSize(circleSize / 2);
}

function draw() {
 
  if (lastX === null) {
    lastX = mouseX;
    lastY = mouseY;
  }

 
  if (dist(mouseX, mouseY, lastX, lastY) >= spacing) {

    fill(255, 0, 0, 120); 
    stroke(0);
    circle(mouseX, mouseY, circleSize);

    fill(255);
    noStroke();
    text(letters[index], mouseX, mouseY);

    index++;
    if (index >= letters.length) index = 0;

    lastX = mouseX;
    lastY = mouseY;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(245);
}