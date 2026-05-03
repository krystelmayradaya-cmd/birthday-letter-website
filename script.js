// ========================================
// PERSONALIZATION VARIABLES
// ========================================
const recipientName = 'Emenep';
const screensOrder = ['landing', 'nameReveal', 'letterSection', 'memoryGallery', 'finalSurprise', 'ending'];
let currentScreenIndex = 0;

// ========================================
// BIRTHDAY MESSAGE (Heartfelt Letter)
// ========================================
const birthdayMessage = `Happy birthday, Emenep! I thank God for your life and His grace so clearly at work in you. Your faithfulness, wisdom, and Christ centered counsel have been a blessing to me—I've learned so much through you. I pray that the Lord continues to sanctify you, strengthen you, and use you for His glory alone. May your joy remain rooted in Christ, and may you keep walking steadfastly according to His word. Grateful to God for you.`;

// ========================================
// MEMORY GALLERY DATA
// ========================================
const memories = [
    {
        title: 'Your Laughter',
        description: 'The way you brighten everyone\'s day with your genuine smile and infectious laughter. Those moments of joy we share together remind me why I\'m grateful to have you in my life.'
    },
    {
        title: 'Your Kindness',
        description: 'Your thoughtful heart and the way you always think of others first. You inspire me daily with your compassion and generosity towards everyone around you.'
    },
    {
        title: 'Your Strength',
        description: 'The quiet strength and resilience you display through challenges. Your unwavering faith and determination are truly inspiring, and I admire your steadfast character.'
    },
    {
        title: 'Your Wisdom',
        description: 'Your insightful advice and spiritual guidance have helped me through so many situations. Your wisdom grounded in Christ\'s teachings is a precious gift to all who know you.'
    }
];

// ========================================
// EASTER EGG DETECTION
// ========================================
let easterEggClicks = 0;
const easterEggTrigger = 5;

// ========================================
// MUSIC CONTROL
// ========================================
const musicToggle = document.getElementById('musicToggle');
const birthdayMusic = document.getElementById('birthdayMusic');
const musicStatus = document.querySelector('.music-status');
let isMusicPlaying = false;

musicToggle.addEventListener('click', toggleMusic);

function toggleMusic() {
    if (isMusicPlaying) {
        birthdayMusic.pause();
        musicStatus.textContent = 'Music: OFF';
        isMusicPlaying = false;
    } else {
        birthdayMusic.play().catch(() => {
            console.log('Audio playback failed - may require user interaction first');
        });
        musicStatus.textContent = 'Music: ON';
        isMusicPlaying = true;
    }
}

// ========================================
// SCREEN NAVIGATION
// ========================================
function nextScreen() {
    if (currentScreenIndex < screensOrder.length - 1) {
        transitionToScreen(screensOrder[currentScreenIndex + 1]);
        currentScreenIndex++;

        // Start typewriter on letter screen
        if (screensOrder[currentScreenIndex] === 'letterSection') {
            setTimeout(() => {
                startTypewriter();
            }, 500);
        }
    }
}

function transitionToScreen(screenId) {
    // Hide all screens
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const targetScreen = document.getElementById(screenId);
    targetScreen.classList.add('active');
}

function restart() {
    currentScreenIndex = 0;
    transitionToScreen('landing');
}

// ========================================
// TYPEWRITER EFFECT
// ========================================
function startTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    const nextButton = document.getElementById('nextAfterLetter');
    typewriterElement.textContent = '';

    let charIndex = 0;
    const speed = 50; // milliseconds per character

    function type() {
        if (charIndex < birthdayMessage.length) {
            typewriterElement.textContent += birthdayMessage.charAt(charIndex);
            charIndex++;
            setTimeout(type, speed);
        } else {
            // Show next button after typing completes
            setTimeout(() => {
                nextButton.style.display = 'block';
                nextButton.style.animation = 'slideInUp 0.6s ease';
            }, 500);
        }
    }

    type();
}

// ========================================
// GALLERY & MEMORY MODAL
// ========================================
const memoryModal = document.getElementById('memoryModal');
const modalMemory = document.getElementById('modalMemory');

function showMemory(index) {
    const memory = memories[index];
    modalMemory.innerHTML = `
        <h3>${memory.title} ✨</h3>
        <p>${memory.description}</p>
    `;
    memoryModal.classList.add('show');
}

function closeMemory() {
    memoryModal.classList.remove('show');
}

// Close modal when clicking outside
memoryModal.addEventListener('click', closeMemory);

// ========================================
// GIFT BOX & CONFETTI
// ========================================
let giftOpened = false;

function openGiftBox() {
    if (!giftOpened) {
        giftOpened = true;
        const surpriseMessage = document.getElementById('surpriseMessage');
        const giftBox = document.querySelector('.gift-box');
        
        // Shake animation
        giftBox.style.animation = 'shake 0.5s ease';
        
        // Show surprise message
        setTimeout(() => {
            surpriseMessage.style.display = 'block';
            createConfetti();
            createFloatingHearts();
        }, 500);
    }
}

// ========================================
// CONFETTI ANIMATION
// ========================================
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const confettiCount = 50;
    const colors = ['#ffd6e8', '#ffb3d9', '#c5d3ff', '#e8d9ff', '#d9e8ff'];

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        container.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// ========================================
// FLOATING HEARTS ANIMATION
// ========================================
function createFloatingHearts() {
    const container = document.getElementById('confetti-container');
    const heartCount = 30;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = window.innerHeight + 'px';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '5';
        heart.style.animation = `floatHeart ${Math.random() * 2 + 3}s ease-in forwards`;
        heart.style.animationDelay = Math.random() * 0.3 + 's';
        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

// ========================================
// CURSOR TRAIL (Hearts & Sparkles)
// ========================================
document.addEventListener('mousemove', (e) => {
    createCursorTrail(e.pageX, e.pageY);
});

function createCursorTrail(x, y) {
    // Random chance to create trail
    if (Math.random() > 0.8) {
        const trail = document.createElement('div');
        trail.classList.add('cursor-trail-item');
        trail.textContent = Math.random() > 0.5 ? '✨' : '💕';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        trail.style.transform = `translate(-50%, -50%)`;
        document.body.appendChild(trail);

        setTimeout(() => {
            trail.remove();
        }, 1000);
    }
}

// ========================================
// EASTER EGG
// ========================================
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        easterEggClicks++;
        if (easterEggClicks === easterEggTrigger) {
            revealEasterEgg();
            easterEggClicks = 0;
        }
    }
});

function revealEasterEgg() {
    const easterMessage = document.createElement('div');
    easterMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ffd6e8, #c5d3ff);
        color: white;
        padding: 40px 60px;
        border-radius: 20px;
        font-size: 1.5rem;
        font-family: 'Great Vibes', cursive;
        text-align: center;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideInUp 0.6s ease;
    `;
    easterMessage.textContent = '🌟 You found the secret message! 🌟 You\'re amazing!';
    document.body.appendChild(easterMessage);

    setTimeout(() => {
        easterMessage.remove();
    }, 3000);
}

// ========================================
// INITIALIZE APP
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log(`🎂 Birthday Letter Website Loaded for ${recipientName}!`);
    
    // Initialize with landing screen
    transitionToScreen('landing');
    
    // Optional: Auto-play music with user gesture
    musicToggle.addEventListener('click', toggleMusic, { once: false });
});

// ========================================
// HANDLE PAGE VISIBILITY (pause music when tab inactive)
// ========================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        birthdayMusic.pause();
        isMusicPlaying = false;
        musicStatus.textContent = 'Music: OFF';
    }
});