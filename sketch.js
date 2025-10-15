let x, y, d, r, g, b, xDir, yDir, speed;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = width/2;
  y = height/2;
  d = random(70,100);

  xDir = random(-1,1);
  yDir = random(-1,1);

  speed = 40;

  r = 240;
  g = 140;
  b = 60;

}

function draw() {
background(10,100,140,5);

r = random(100,255);
g = random(10,40);
b = random(70,255);

fill(r,g,b);
noStroke();
circle(x,y,d);

//keep the ball inside the frame
if ((x > width)||(x < 0))
{
  xDir =-xDir;
}
 if((y > height)||(y < 0))
{
  yDir =-yDir;
}

x += xDir*speed;
y += yDir*speed;

}