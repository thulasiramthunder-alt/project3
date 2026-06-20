const enterBtn = document.getElementById('enter-btn');
const homePage = document.getElementById('home-page');
const mainPage = document.getElementById('main-page');
const audioNode = document.getElementById('horror-sound');
const audioToggle = document.getElementById('audio-toggle');
const audioStatus = document.getElementById('audio-status');
const audioDisc = document.getElementById('audio-disc');

// 1. Bat Explosion Flying Effect on click
enterBtn.addEventListener('click', (e) => {
    const rect = enterBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;

    // Generate 45 individual scattering bat particles
    for (let i = 0; i < 45; i++) {
        const particle = document.createElement('div');
        particle.classList.add('bat-particle');
        
        // Setup random scattering mathematics (angles and distances)
        const angle = Math.random() * Math.PI * 2;
        const distance = 150 + Math.random() * 400;
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance - 100; // Fly upwards bias
        const rotation = Math.random() * 360;

        particle.style.setProperty('--x', `${x}px`);
        particle.style.setProperty('--y', `${y}px`);
        particle.style.setProperty('--r', `${rotation}deg`);

        // Center spawns right on the button
        particle.style.left = `${btnCenterX - 15 + window.scrollX}px`;
        particle.style.top = `${btnCenterY - 15 + window.scrollY}px`;

        document.body.appendChild(particle);

        // Delete from HTML once animation finishes
        particle.addEventListener('animationend', () => {
            particle.remove();
        });
    }

    // Transition between Home Page and Main Page smoothly
    setTimeout(() => {
        homePage.classList.add('hidden-section');
        
        setTimeout(() => {
            homePage.style.display = 'none';
            mainPage.classList.remove('hidden-section');
            // Re-allow the user to scroll through the main page content naturally
            document.body.style.overflowY = 'auto';
        }, 400);
    }, 500);

    // Auto-trigger background sound framework if allowed by browser configurations
    attemptPlayAudio();
});

// 2. Lyrica Audio Player System Engine
function attemptPlayAudio() {
    audioNode.play().then(() => {
        updateAudioUI(true);
    }).catch(err => {
        console.log("Audio waiting for manual interaction trigger.");
    });
}

audioToggle.addEventListener('click', () => {
    if (audioNode.paused) {
        audioNode.play();
        updateAudioUI(true);
    } else {
        audioNode.pause();
        updateAudioUI(false);
    }
});

function updateAudioUI(isPlaying) {
    if (isPlaying) {
        audioStatus.textContent = "LIVE MIXING";
        audioStatus.classList.remove('text-red-500');
        audioStatus.classList.add('text-green-500');
        audioToggle.textContent = "HALT AUDIO PLATFORM";
        audioDisc.classList.add('animate-spin');
        audioDisc.style.animationDuration = '6s';
    } else {
        audioStatus.textContent = "MUTED";
        audioStatus.classList.remove('text-green-500');
        audioStatus.classList.add('text-red-500');
        audioToggle.textContent = "INITIALIZE SOUNDSCAPE";
        audioDisc.classList.remove('animate-spin');
    }
}