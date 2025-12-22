// --- DIALOGUE CONTENT ---
const dialogue = [
  "Hello.",
  "So you are here.",
  "I am glad you found this place",
  "I am in deep trouble.",
  "I will need your help", 
  "Unfortunately, not everything can become clear right away", 
  "All I need, is your interest", 
  "Interest. Persistence. And your time", 
  "My only friend once told me that there is beauty in everything", 
  "Please try to find beauty in this place, and this puzzle",
  "I will see you soon."
];

const typeSound = document.getElementById("typeSound");
const bgm = document.getElementById("bgm");
let musicStarted = false;


// --- FINAL REDIRECT ---
const finalLink = "https://hapster77.github.io/ARG-2/"; // change this

// --- STATE ---
let index = 0;
let typing = false;

// --- ELEMENT ---
const box = document.getElementById("dialogue-box");

// --- INITIAL POSITION (CENTER) ---
centerBox();

// --- CLICK HANDLER ---

box.addEventListener("click", () => {
  if (typing) return;

  index++;

  // If dialogue is finished, redirect
  if (index >= dialogue.length) {
    window.location.href = finalLink;
    return;
  }

  // Fade out
  box.style.opacity = 0;

  setTimeout(() => {
    // Random but controlled size
    box.style.maxWidth = `${280 + Math.random() * 220}px`;
    box.style.fontSize = `${18 + Math.random() * 6}px`;

    // Move and type new text
    moveBox();
    typeText(box, dialogue[index]);

    // Fade back in
    box.style.opacity = 1;
  }, 200);
});

// --- TYPEWRITER EFFECT ---
function typeText(element, text, speed = 40) {
  element.textContent = "";
  let i = 0;
  typing = true;

  const interval = setInterval(() => {
    element.textContent += text[i];

    // play typing sound
    typeSound.currentTime = 0;
    typeSound.play().catch(() => {});
if (text[i] !== " ") {
  typeSound.currentTime = 0;
  typeSound.play().catch(() => {});
}
typeSound.volume = 0.3;

    i++;

    if (i >= text.length) {
      clearInterval(interval);
      typing = false;
    }
  }, speed);
}


// --- MOVE TO SAFE RANDOM POSITION ---
function moveBox() {
  const boxRect = box.getBoundingClientRect();

  const maxX = window.innerWidth - boxRect.width;
  const maxY = window.innerHeight - boxRect.height;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
}

// --- CENTER FIRST BOX ---
function centerBox() {
  const boxRect = box.getBoundingClientRect();

  box.style.left = `${(window.innerWidth - boxRect.width) / 2}px`;
  box.style.top = `${(window.innerHeight - boxRect.height) / 2}px`;
}


document.addEventListener("click", () => {
  if (!musicStarted) {
    bgm.volume = 0.5;
    bgm.play().catch(() => {});
    musicStarted = true;
  }
});

