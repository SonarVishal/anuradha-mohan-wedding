/*==================================================
            BACKGROUND MUSIC
            music.js
==================================================*/

const bgMusic = document.getElementById("bgMusic");
const musicButton = document.getElementById("music-btn");

//==============================================
// Settings
//==============================================

bgMusic.volume = 0.4;

let isPlaying = false;

//==============================================
// Play Music
//==============================================

function playMusic() {

    bgMusic.play()
        .then(() => {

            isPlaying = true;

            musicButton.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

            musicButton.classList.add("playing");

            localStorage.setItem("music", "playing");

        })
        .catch(() => {

            console.log("Autoplay blocked");

        });

}

//==============================================
// Pause Music
//==============================================

function pauseMusic() {

    bgMusic.pause();

    isPlaying = false;

    musicButton.innerHTML =
        '<i class="fa-solid fa-music"></i>';

    musicButton.classList.remove("playing");

    localStorage.setItem("music", "paused");

}

//==============================================
// Toggle Music
//==============================================

musicButton.addEventListener("click", () => {

    if (isPlaying) {

        pauseMusic();

    }

    else {

        playMusic();

    }

});

//==============================================
// Auto Play
// Browser allows after first interaction
//==============================================

function firstInteraction() {

    const state = localStorage.getItem("music");

    if (state === "playing") {

        playMusic();

    }

    window.removeEventListener("click", firstInteraction);

    window.removeEventListener("touchstart", firstInteraction);

    window.removeEventListener("keydown", firstInteraction);

}

window.addEventListener("click", firstInteraction);

window.addEventListener("touchstart", firstInteraction);

window.addEventListener("keydown", firstInteraction);

//==============================================
// Restore Previous State
//==============================================

window.addEventListener("load", () => {

    const state = localStorage.getItem("music");

    if (state === "paused") {

        pauseMusic();

    }

});

//==============================================
// Music Ends
//==============================================

bgMusic.addEventListener("ended", () => {

    if (bgMusic.loop === false) {

        pauseMusic();

    }

});

//==============================================
// Keyboard Shortcut
// Press M
//==============================================

document.addEventListener("keydown", (e) => {

    if (e.key.toLowerCase() === "m") {

        if (isPlaying) {

            pauseMusic();

        }

        else {

            playMusic();

        }

    }

});

//==============================================
// Volume Control
// Arrow Up / Down
//==============================================

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowUp") {

        bgMusic.volume = Math.min(1, bgMusic.volume + 0.1);

    }

    if (e.key === "ArrowDown") {

        bgMusic.volume = Math.max(0, bgMusic.volume - 0.1);

    }

});

//==============================================
// Rotate Music Button While Playing
//==============================================

setInterval(() => {

    if (isPlaying) {

        musicButton.style.transform += " rotate(10deg)";

    }

}, 150);

//==============================================
// Console Message
//==============================================

console.log("🎵 Music Module Loaded");