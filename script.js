const canvas = document.getElementById('hero-canvas');
const context = canvas.getContext('2d');
const frameCount = 192;
const currentFrame = index => (
    `assets/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
);

const images = [];
const frames = {
    frame: 0
};

// Preload images
for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
}

// Set canvas dimensions
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Function to calculate image scaling to 'cover' the canvas
const render = () => {
    // Ensure index is within 0 to frameCount - 1
    const index = Math.min(frameCount - 1, Math.max(0, frames.frame));
    const currentImage = images[index];

    if (!currentImage || !currentImage.complete) return;

    // Clear canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate 'contain' or 'cover' dimensions
    // We want 'cover' behavior: fill the screen, cropping if necessary
    const hRatio = canvas.width / currentImage.width;
    const vRatio = canvas.height / currentImage.height;
    const ratio = Math.max(hRatio, vRatio); // Use max for 'cover'

    const centerShift_x = (canvas.width - currentImage.width * ratio) / 2;
    const centerShift_y = (canvas.height - currentImage.height * ratio) / 2;

    context.drawImage(
        currentImage,
        0, 0, currentImage.width, currentImage.height,
        centerShift_x, centerShift_y, currentImage.width * ratio, currentImage.height * ratio
    );
};

// Start rendering once the first image loads
images[0].onload = render;

// Resize handler
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
});

// Scroll handler
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
    var scrollFraction = scrollTop / maxScrollTop;

    // Clamp scrollFraction between 0 and 1
    if (scrollFraction < 0) scrollFraction = 0;
    if (scrollFraction > 1) scrollFraction = 1;

    // Map scroll fraction to frame index (0 to 191)
    const frameIndex = Math.floor(scrollFraction * (frameCount - 1));

    requestAnimationFrame(() => {
        frames.frame = frameIndex;
        render();
    });
});

render();
