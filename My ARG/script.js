const form = document.getElementById("passwordForm");
const passwordInput = document.getElementById("pwd");
const errorText = document.getElementById("error");

const bgm = document.getElementById("bgm");
let musicStarted = false;

// Start music on first click anywhere
document.addEventListener("click", () => {
  if (!musicStarted) {
    bgm.play().catch(() => {});
    bgm.volume = 0.5;
bgm.currentTime = Math.random() * bgm.duration;

    musicStarted = true;
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (passwordInput.value === "Bingus") {
    window.location.href = "https://example.com"; // change this
  } else {
    errorText.textContent = "Incorrect password.";
    passwordInput.value = "";
  }
});
