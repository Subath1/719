// Create floating hearts
function createHeart() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heart = document.createElement('div');
    heart.classList.add('heart');

    // Random heart emoji
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💞'];
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    // Random position
    heart.style.left = Math.random() * 100 + '%';

    // Random animation duration
    heart.style.animationDuration = (Math.random() * 3 + 5) + 's';

    // Random delay
    heart.style.animationDelay = Math.random() * 2 + 's';

    heartsContainer.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 8000);
}

// Generate hearts continuously
setInterval(createHeart, 300);

// Initial hearts
for (let i = 0; i < 15; i++) {
    setTimeout(createHeart, i * 200);
}

// Show message sequence
function showMessage() {
    const landingScreen = document.getElementById('landingScreen');
    const teasingScreen = document.getElementById('teasingScreen');
    const finalScreen = document.getElementById('finalScreen');
    const bgMusic = document.getElementById('bgMusic');

    // Try to play background music (may require user interaction)
    bgMusic.play().catch(e => {
        console.log('Audio autoplay prevented:', e);
    });

    // Fade out landing screen
    landingScreen.classList.add('fade-out');

    setTimeout(() => {
        landingScreen.classList.add('hidden');
        teasingScreen.classList.remove('hidden');

        // Show teasing message for 1.5 seconds
        setTimeout(() => {
            teasingScreen.classList.add('fade-out');

            setTimeout(() => {
                teasingScreen.classList.add('hidden');
                finalScreen.classList.remove('hidden');
            }, 800);
        }, 1500);
    }, 800);
}

// Add click sound effect (optional)
document.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.transform = 'translateY(-5px) scale(1.05)';
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translateY(0) scale(1)';
    });
});

// Prevent context menu on images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('contextmenu', e => e.preventDefault());
    });
});
