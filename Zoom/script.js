const imageContainer = document.getElementById("imageContainer");
const sourceImage = document.getElementById("sourceImage");
const zoomContainer = document.getElementById("zoomContainer");
const zoomImage = document.getElementById("zoomImage");
const lens = document.getElementById("lens");

const zoomLevel = 2.5;

/* Set zoom scale */
zoomImage.style.transform = `scale(${zoomLevel})`;

/* Show zoom on enter */
imageContainer.addEventListener("mouseenter", () => {
  lens.style.display = "block";
  zoomContainer.style.display = "block";
});

/* Hide zoom on leave */
imageContainer.addEventListener("mouseleave", () => {
  lens.style.display = "none";
  zoomContainer.style.display = "none";
});

/* Move lens and zoom image */
imageContainer.addEventListener("mousemove", (e) => {
  const rect = imageContainer.getBoundingClientRect();

  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  const lensSize = lens.offsetWidth / 2;

  /* Clamp lens inside image */
  if (x < lensSize) x = lensSize;
  if (y < lensSize) y = lensSize;
  if (x > rect.width - lensSize) x = rect.width - lensSize;
  if (y > rect.height - lensSize) y = rect.height - lensSize;

  /* Position lens */
  lens.style.left = `${x - lensSize}px`;
  lens.style.top = `${y - lensSize}px`;

  /* Calculate zoom movement */
  const percentX = x / rect.width;
  const percentY = y / rect.height;

  const maxMoveX = sourceImage.width * zoomLevel - zoomContainer.offsetWidth;
  const maxMoveY = sourceImage.height * zoomLevel - zoomContainer.offsetHeight;

  zoomImage.style.transform = `
    scale(${zoomLevel})
    translate(${-percentX * maxMoveX / zoomLevel}px,
              ${-percentY * maxMoveY / zoomLevel}px)
  `;
});