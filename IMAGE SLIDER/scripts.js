const track = document.querySelector(".slider__track");
const prevBtn = document.querySelector(".slider__btn--prev");
const nextBtn = document.querySelector(".slider__btn--next");
const dotsContainer = document.querySelector(".slider__dots");

const TOTAL_SLIDES = 10;
let currentIndex = 0;
let autoPlayInterval;

/* ======================
   Create Slides
====================== */

for (let i = 1; i <= TOTAL_SLIDES; i++) {
  const img = document.createElement("img");
  img.src = `https://picsum.photos/seed/${i}/1200/700`;
  img.alt = `Slide ${i}`;
  img.loading = "lazy";
  track.appendChild(img);
}

/* ======================
   Create Dots
====================== */

for (let i = 0; i < TOTAL_SLIDES; i++) {
  const dot = document.createElement("div");
  dot.classList.add("slider__dot");
  dot.addEventListener("click", () => goToSlide(i));
  dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll(".slider__dot");

/* ======================
   Update Slider
====================== */

function updateSlider() {
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentIndex].classList.add("active");
}

/* ======================
   Navigation
====================== */

function nextSlide() {
  currentIndex = (currentIndex + 1) % TOTAL_SLIDES;
  updateSlider();
}

function prevSlide() {
  currentIndex =
    (currentIndex - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;
  updateSlider();
}

function goToSlide(index) {
  currentIndex = index;
  updateSlider();
}

/* ======================
   Autoplay
====================== */

function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 4000);
}

function stopAutoPlay() {
  clearInterval(autoPlayInterval);
}

startAutoPlay();

/* ======================
   Events
====================== */

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

track.addEventListener("mouseenter", stopAutoPlay);
track.addEventListener("mouseleave", startAutoPlay);

/* Keyboard Support */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});

/* Touch Support */
let startX = 0;

track.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

track.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) nextSlide();
  if (endX - startX > 50) prevSlide();
});

/* Initialize */
updateSlider();