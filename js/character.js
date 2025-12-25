let slideIndex = 0;
showSlides(slideIndex);

function showSlides(n) {
  const slides = document.getElementsByClassName("slide");
  if (n >= slides.length) slideIndex = 0;
  if (n < 0) slideIndex = slides.length - 1;

  for (let slide of slides) {
    slide.style.display = "none";
  }

  slides[slideIndex].style.display = "block";
}

// Next/Prev buttons
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    slideIndex--;
    showSlides(slideIndex);
  });

  nextBtn.addEventListener("click", () => {
    slideIndex++;
    showSlides(slideIndex);
  });
}

// Auto slide (opsional)
setInterval(() => {
  slideIndex++;
  showSlides(slideIndex);
}, 5000);
