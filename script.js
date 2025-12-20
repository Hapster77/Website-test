const dialogue = [
  "Hello.",
  "You found this place.",
  "That was not an accident.",
  "Keep clicking.",
  "Goodbye."
];

const finalLink = "https://example.com";

let index = 0;
const box = document.getElementById("dialogue-box");

box.addEventListener("click", () => {
  index++;

  if (index >= dialogue.length) {
    window.location.href = finalLink;
    return;
  }

  box.style.opacity = 0;

  setTimeout(() => {
    box.textContent = dialogue[index];
    box.style.maxWidth = `${200 + Math.random() * 200}px`;
    moveBox();
    box.style.opacity = 1;
  }, 200);
});

function moveBox() {
  const boxRect = box.getBoundingClientRect();
  const maxX = window.innerWidth - boxRect.width;
  const maxY = window.innerHeight - boxRect.height;

  box.style.left = `${Math.random() * maxX}px`;
  box.style.top = `${Math.random() * maxY}px`;
}
