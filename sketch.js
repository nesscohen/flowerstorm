let stemHeight = 120;
let seasonCounter = 0;
let trees = [];
let weatherParticles = [];
let trail = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // Initialize background trees
  for (let i = 0; i < 8; i++) {
    trees.push({
      x: random(width),
      speed: random(1.5, 4),
      size: random(60, 110)
    });
  }

  // Initialize weather (rain/snow)
  for (let i = 0; i < 100; i++) {
    weatherParticles.push(new WeatherParticle());
  }
}

function draw() {
  // 1. Season Cycle Logic
  seasonCounter += 0.01;
  let cycle = sin(seasonCounter); 
  
  let bgR = 100 + 100 * sin(seasonCounter);
  let bgG = 80 + 80 * sin(seasonCounter + 2);
  let bgB = 120 + 120 * sin(seasonCounter + 4);
  background(bgR, bgG, bgB);

  // 2. Weather Effects
  let isRaining = cycle > 0;
  for (let p of weatherParticles) {
    p.update(isRaining);
    p.display(isRaining);
  }

  // 3. Moving Trees
  for (let t of trees) {
    drawTree(t.x, height * 0.8, t.size);
    t.x -= t.speed;
    if (t.x < -t.size) t.x = width + t.size;
  }

  // 4. Ground
  noStroke();
  fill(20, 100, 20);
  rect(0, height * 0.8, width, height * 0.2);

  // 5. Static Flower
  drawFlower(width / 2, height * 0.8, 150 + sin(frameCount * 0.05) * 10);

  // 6. Meteor Logic (Circle + Gradient Trail)
  trail.push({ x: mouseX, y: mouseY });
  if (trail.length > 25) {
    trail.shift();
  }

  // Draw Trail with Gradient Effect
  for (let i = 0; i < trail.length; i++) {
    let size = map(i, 0, trail.length, 5, 25);
    let alpha = map(i, 0, trail.length, 0, 255);
    // Gradient colors from orange-red to bright yellow
    fill(255, map(i, 0, trail.length, 50, 255), 0, alpha);
    noStroke();
    circle(trail[i].x, trail[i].y, size);
  }

  // Bright Meteor Head
  fill(255, 255, 200);
  circle(mouseX, mouseY, 30);
  // Outer Glow
  fill(255, 255, 255, 100);
  circle(mouseX, mouseY, 45);
}

function drawFlower(x, y, h) {
  push();
  translate(x, y);
  stroke(50, 255, 50);
  strokeWeight(10);
  line(0, 0, 0, -h);
  
  translate(0, -h);
  noStroke();
  for (let i = 0; i < 8; i++) {
    push();
    rotate(TWO_PI * i / 8 + frameCount * 0.15);
    fill(255, 20, 147);
    ellipse(25, 0, 45, 20);
    pop();
  }
  fill(255, 220, 0);
  circle(0, 0, 35);
  pop();
}

function drawTree(x, y, s) {
  push();
  noStroke();
  fill(60, 40, 20);
  rect(x - s * 0.1, y - s * 0.4, s * 0.2, s * 0.4);
  fill(0, 60, 0, 230);
  triangle(x - s * 0.4, y - s * 0.3, x + s * 0.4, y - s * 0.3, x, y - s);
  pop();
}

class WeatherParticle {
  constructor() { this.reset(); }
  reset() {
    this.x = random(width);
    this.y = random(-height, 0);
    this.speed = random(4, 7);
  }
  update(isRain) {
    this.y += isRain ? this.speed * 1.8 : this.speed * 0.6;
    if (this.y > height) this.reset();
  }
  display(isRain) {
    if (isRain) {
      stroke(200, 255, 255, 150);
      line(this.x, this.y, this.x, this.y + 12);
    } else {
      noStroke();
      fill(255, 255, 255, 180);
      circle(this.x, this.y, 5);
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}