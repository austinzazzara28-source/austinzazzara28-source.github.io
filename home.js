var r = 200;
var g = 200;
var b = 150;

var sacc = {
  x : 40,
  y : 200,
  d : 75,
};

var kitty = {
  x: 50,
  y: 150,
  text : ":3",
}

var cat = {
  headX: 75,
  headY: 300,
  headD: 100,
};
let pX = cat.headX - 25;
let pY = cat.headY;

let PX = cat.headX + 25;
let PY = cat.headY;

function setup() {
  createCanvas (600, 400);
}

function draw() {
  background (r, g, b);
 
  fill(250, 200, 200);
  ellipse (sacc.x, sacc.y, sacc.d, sacc.d,);
  fill("black");
  circle (sacc.x - 20, sacc.y - 5, sacc.d - 45);
  circle (sacc.x + 20, sacc.y - 5, sacc.d - 45);
  
  rect (sacc.x - 9, sacc.y + 10, 20, 15, 0, 0, 10, 10);

  fill ("white");
  
  circle (sacc.x + 24, sacc.y - 10 , sacc.d - 60);
  circle (sacc.x - 16, sacc.y - 10 , sacc.d - 60);
  
  rect (sacc.x - 9, sacc.y + 10, 20, 4)

  fill("black")
  textSize (50)
text (kitty.text, kitty.x, kitty.y)
  
sacc.x = sacc.x + 1;
  kitty.x = kitty.x + 1 ;

  if (sacc.x >= 200) {
    sacc.x = 200
  }

  if (kitty.x >= 500) {
    kitty.x = kitty.x - 1
  }
  fill ("white");
  triangle (cat.headX-50, cat.headY, cat.headX-15, cat.headY-48,cat.headX-65, cat.headY-50);
  triangle(cat.headX+50, cat.headY, cat.headX + 69, cat.headY-48, cat.headX + 15, cat.headY-48);

  triangle (cat.headX-18, cat.headY + 45, cat.headX-60, cat.headY + 45, cat.headX-45, cat.headY);
  triangle (cat.headX + 20, cat.headY + 45, cat.headX + 65, cat.headY + 45, cat.headX + 45, cat.headY);
  
  fill ("lightpink");
  
  triangle(cat.headX -49 , cat.headY - 5, cat.headX-20, cat.headY-45, cat.headX- 60, cat.headY-45);
  triangle(cat.headX +49, cat.headY-5, cat.headX + 65, cat.headY-45, cat.headX +20, cat.headY-45);
fill("white");
  circle(cat.headX, cat.headY, cat.headD);

  fill(71, 71, 71);
  let offsetVector = createVector(pX - mouseX, pY - mouseY);
  offsetVector.normalize();
  offsetVector.mult(5);
  circle(pX - offsetVector.x, pY - offsetVector.y, 30);

  let offsettVector = createVector(PX - mouseX, PY - mouseY);
  offsettVector.normalize();
  offsettVector.mult(5);
  circle(PX - offsettVector.x, PY - offsettVector.y, 30);

  
  
}