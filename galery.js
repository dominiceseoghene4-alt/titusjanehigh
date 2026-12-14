
const galleryImages = document.querySelectorAll(".gallery-card img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const imageCaption = document.getElementById("imageCaption");
const imageNumber = document.getElementById("imageNumber");

const closeBtn = document.getElementById("closeBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;

// OPEN IMAGE
function openImage(index) {
    currentIndex = index;

    const selectedImage = galleryImages[currentIndex];

    lightboxImage.src = selectedImage.src;
    lightboxImage.alt = selectedImage.alt;

    imageCaption.textContent = selectedImage.alt;

    imageNumber.textContent =
        `${currentIndex + 1} / ${galleryImages.length}`;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}

// CLOSE IMAGE
function closeImage() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "auto";
}

// NEXT IMAGE
function nextImage() {
    currentIndex++;

    if (currentIndex >= galleryImages.length) {
        currentIndex = 0;
    }

    openImage(currentIndex);
}

// PREVIOUS IMAGE
function previousImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = galleryImages.length - 1;
    }

    openImage(currentIndex);
}

// MAKE ALL 20 IMAGES CLICKABLE
galleryImages.forEach((image, index) => {
    image.addEventListener("click", () => {
        openImage(index);
    });
});

// BUTTON EVENTS
closeBtn.addEventListener("click", closeImage);
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", previousImage);

// CLOSE WHEN CLICKING OUTSIDE IMAGE
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeImage();
    }
});

// KEYBOARD CONTROLS
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeImage();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }
});
