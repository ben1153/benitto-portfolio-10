const typedText = document.getElementById("typed");
const roles = ["Java Developer", "Full Stack Developer", "Web Designer", "Gay and LGBT"];
let roleIndex = 0;
let charIndex = 0;
let typingDelay = 100;
let erasingDelay = 50;
let newTextDelay = 2000;

function type() {
  if (charIndex < roles[roleIndex].length) {
    typedText.textContent += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, newTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    typedText.textContent = roles[roleIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, typingDelay);
  }
}

if (roles.length) setTimeout(type, newTextDelay);

// Counter Animation
