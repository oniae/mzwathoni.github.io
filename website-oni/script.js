// Animasi mengetik untuk nama program studi dan perkenalan.
const phrases = [
  "Sistem Informasi",
  "Universitas Hamzanwadi",
  "Information Systems Student"
];
const movingText = document.getElementById("movingText");
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function animateText() {
  const phrase = phrases[phraseIndex];
  movingText.textContent = phrase.slice(0, letterIndex);

  if (!deleting && letterIndex < phrase.length) {
    letterIndex++;
    setTimeout(animateText, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(animateText, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(animateText, deleting ? 1250 : 350);
  }
}
animateText();

document.getElementById("year").textContent = new Date().getFullYear();
