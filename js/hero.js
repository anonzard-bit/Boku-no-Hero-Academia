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

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const cards = document.querySelectorAll(".character-card");
const modal = document.getElementById("characterModal");
const closeModal = document.getElementById("closeModal");

const modalName = document.getElementById("modalName");
const modalQuirk = document.getElementById("modalQuirk");
const modalDesc = document.getElementById("modalDesc");

cards.forEach(card => {
  card.addEventListener("click", () => {
    modalName.innerText = card.dataset.name;
    modalQuirk.innerText = "Quirk: " + card.dataset.quirk;
    modalDesc.innerText = card.dataset.desc;
    modal.classList.add("active");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.remove("active");
  }
});
