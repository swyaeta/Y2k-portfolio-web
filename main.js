const cat = document.getElementById("cat1");
const catWalk = document.getElementById("cat2");

let catX = 200, catY = 200;
let mouseX = 200, mouseY = 200;
let step = 0;
let faceRight = true;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function sparkle() {
  const s = document.createElement("span");
  s.textContent = ["*", "+", "."][Math.floor(Math.random() * 3)];
  s.style.position = "fixed";
  s.style.left = (faceRight ? catX - 5 : catX + 140) + "px"; // her rump
  s.style.top = catY + 40 + Math.random() * 20 + "px";
  s.style.color = ["hotpink", "gold", "deepskyblue"][Math.floor(Math.random() * 3)];
  s.style.fontSize = "18px";
  s.style.fontWeight = "bold";
  s.style.pointerEvents = "none";
  s.style.zIndex = 99998;
  document.body.appendChild(s);
  setTimeout(() => s.remove(), 700);
}

setInterval(() => {
  const dx = mouseX - catX;
  const dy = mouseY - catY;
  const dist = Math.hypot(dx, dy);
  const moving = dist > 80;

  if (moving) {
    catX += (dx / dist) * 3;
    catY += (dy / dist) * 3;
    step = 1 - step;
    if (Math.abs(dx) > 5) faceRight = dx > 0;
    sparkle();
  }

  const eyes = moving ? "o.o" : "^.^";
  const legs = moving && step ? "\\|    |/" : "/|    |\\";

  if (faceRight) {
    // head on the right, body + tail on the left
    catWalk.textContent =
      "      /\\_/\\\n" +
      "~~~~~( " + eyes + " )\n" +
      "      > u <\n" +
      " (         )\n" +
      "  " + legs;
  } else {
    // head on the left, body + tail on the right
    catWalk.textContent =
      " /\\_/\\\n" +
      "( " + eyes + " )~~~~~\n" +
      " > u <\n" +
      "(         )\n" +
      " " + legs;
  }

  cat.style.left = catX + "px";
  cat.style.top = catY + "px";
}, 60);


async function getSaying() {
    try {
        const response = await fetch("https://port1-1-kmbb.onrender.com/sayings");
        const message = await response.text();
        document.getElementById("message").textContent = message;
    } catch (error) {
        console.log(error);
        document.getElementById("message").textContent = "Oops! Something went wrong.";
    }
}