/*==================================================
            LIVE COUNTDOWN
            countdown.js
==================================================*/

//==============================================
// Wedding Date
//==============================================

// Format:
// YYYY-MM-DDTHH:MM:SS

 
const weddingDate = new Date("2026-07-24T14:00:00").getTime();


//==============================================
// Countdown Function
//==============================================

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    // Wedding Completed

    if (distance <= 0) {

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        document.querySelector(".countdown .section-title p").innerHTML =
            "💖 Today is Our Wedding Day 💖";

        clearInterval(timer);

        startCelebration();

        return;

    }

    //==========================================
    // Time Calculation
    //==========================================

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    //==========================================
    // Display
    //==========================================

    document.getElementById("days").innerHTML =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerHTML =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerHTML =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerHTML =
        String(seconds).padStart(2, "0");

    //==========================================
    // Pulse Animation
    //==========================================

    document.querySelectorAll(".time-box").forEach(box => {

        box.classList.add("active");

        setTimeout(() => {

            box.classList.remove("active");

        }, 400);

    });

}


//==============================================
// Wedding Celebration
//==============================================

function startCelebration() {

    const title =
        document.querySelector(".countdown .section-title h2");

    title.innerHTML = "🎉 Congratulations 🎉";

    for (let i = 0; i < 120; i++) {

        createConfetti();

    }

}


//==============================================
// Confetti
//==============================================

function createConfetti() {

    const confetti = document.createElement("div");

    confetti.style.position = "fixed";

    confetti.style.width = "10px";

    confetti.style.height = "10px";

    confetti.style.background =
        `hsl(${Math.random()*360},100%,60%)`;

    confetti.style.left =
        Math.random() * 100 + "%";

    confetti.style.top = "-20px";

    confetti.style.borderRadius = "50%";

    confetti.style.zIndex = "99999";

    confetti.style.pointerEvents = "none";

    document.body.appendChild(confetti);

    const duration = Math.random() * 3000 + 3000;

    confetti.animate(

        [

            {
                transform: "translateY(0) rotate(0deg)"
            },

            {
                transform:
                    `translateY(${window.innerHeight+100}px)
                     rotate(${Math.random()*720}deg)`
            }

        ],

        {

            duration: duration,

            easing: "linear"

        }

    );

    setTimeout(() => {

        confetti.remove();

    }, duration);

}


//==============================================
// Start Countdown
//==============================================

updateCountdown();

const timer = setInterval(updateCountdown, 1000);