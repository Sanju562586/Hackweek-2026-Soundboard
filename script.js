let activeSounds = {};
let currentVolume = 0.8;

const volumeSlider = document.getElementById("volume-slider");
const volumeValue = document.getElementById("volume-value");
const volumeIcon = document.getElementById("volume-icon");
const stopAllButton = document.getElementById("stop-all");
const soundCards = document.querySelectorAll(".sound-card");

const soundUrls = {
    "1": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/bruh.mp3",
    "2": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/vine-boom.mp3",
    "3": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/oof.mp3",
    "4": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/taco-bell.mp3",
    "5": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/anime-wow.mp3",
    "6": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/WinError.mp3",
    "7": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/bababooey.mp3",
    "8": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/bonk.mp3",
    "9": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/gta5-wasted.mp3",
    "10": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/DUN_DUN.mp3",
    "11": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/discord-notification.mp3",
    "12": "https://raw.githubusercontent.com/3kh0/soundboard/main/sounds/yeet.mp3"
};

volumeSlider.addEventListener("input", (e) => {
    const val = parseInt(e.target.value);
    currentVolume = val / 100;
    volumeValue.textContent = `${val}%`;

    Object.values(activeSounds).forEach(sound => {
        sound.audio.volume = currentVolume;
    });

    if (val === 0) {
        volumeIcon.className = "fa-solid fa-volume-xmark";
    } else if (val < 40) {
        volumeIcon.className = "fa-solid fa-volume-off";
    } else if (val < 75) {
        volumeIcon.className = "fa-solid fa-volume-low";
    } else {
        volumeIcon.className = "fa-solid fa-volume-high";
    }
});

stopAllButton.addEventListener("click", () => {
    Object.keys(activeSounds).forEach(id => {
        stopSound(id);
    });
});

soundCards.forEach(card => {
    card.addEventListener("click", () => {
        const soundId = card.dataset.sound;
        playSound(soundId, card);
    });
});

document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    
    const key = e.key.toLowerCase();
    const card = Array.from(soundCards).find(c => c.dataset.key === key);
    if (card) {
        const soundId = card.dataset.sound;
        playSound(soundId, card);
        
        // Visual feedback for key press
        card.style.transform = "scale(0.95)";
        setTimeout(() => {
            card.style.transform = "";
        }, 100);
    }
});

function playSound(id, card) {
    if (activeSounds[id]) {
        stopSound(id);
    }

    card.classList.add("playing");
    
    const audio = new Audio(soundUrls[id]);
    audio.volume = currentVolume;
    
    audio.addEventListener("ended", () => {
        card.classList.remove("playing");
        delete activeSounds[id];
    });

    audio.addEventListener("error", () => {
        card.classList.remove("playing");
        delete activeSounds[id];
    });

    audio.play().catch(() => {
        card.classList.remove("playing");
        delete activeSounds[id];
    });

    activeSounds[id] = {
        audio: audio,
        card: card
    };
}

function stopSound(id) {
    const sound = activeSounds[id];
    if (sound) {
        sound.audio.pause();
        sound.audio.currentTime = 0;
        sound.card.classList.remove("playing");
        delete activeSounds[id];
    }
}
