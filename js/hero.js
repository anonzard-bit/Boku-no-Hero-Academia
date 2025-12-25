const texts = [
  "PLUS ULTRA",
  "BE A HERO",
  "GO BEYOND"
];

let index = 0;
const title = document.getElementById("hero-title");

setInterval(() => {
  title.innerText = texts[index];
  index = (index + 1) % texts.length;
}, 3000);
