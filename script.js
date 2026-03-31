let images = document.querySelectorAll(".gallery img");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");

let currentIndex = 0;

function openLightbox(img) {
    lightbox.style.display = "block";
    lightboxImg.src = img.src;

    images.forEach((image, index) => {
        if (image.src === img.src) {
            currentIndex = index;
        }
    });
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    lightboxImg.src = images[currentIndex].src;
}

function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    lightboxImg.src = images[currentIndex].src;
}