/*==================================================
            FLOWER PETALS
            petals.js
==================================================*/

const petalContainer = document.getElementById("petal-container");

// Number of petals on screen
const MAX_PETALS = 35;

// Flower colors
const colors = [
    "#ffd6e7",
    "#ffc1d6",
    "#ffe0ec",
    "#fff1f6",
    "#f8c8dc",
    "#ffb6c1"
];

//========================================
// Create Petal
//========================================

function createPetal() {

    if (petalContainer.children.length >= MAX_PETALS) return;

    const petal = document.createElement("div");

    petal.classList.add("petal");

    // Random Size
    const size = Math.random() * 18 + 10;

    petal.style.width = size + "px";
    petal.style.height = size + "px";

    // Random Position
    petal.style.left = Math.random() * 100 + "vw";

    // Random Color
    petal.style.background =
        colors[Math.floor(Math.random() * colors.length)];

    // Random Speed
    const duration = Math.random() * 6 + 8;

    petal.style.animationDuration = duration + "s";

    // Random Delay
    petal.style.animationDelay =
        Math.random() * 3 + "s";

    // Random Opacity
    petal.style.opacity =
        Math.random() * .5 + .5;

    // Random Rotation
    petal.style.transform =
        `rotate(${Math.random()*360}deg)`;

    petalContainer.appendChild(petal);

    // Horizontal Drift
    let drift = Math.random() * 80 - 40;

    petal.animate(

        [

            {
                transform:
                    `translate(0,-100px)
                     rotate(0deg)`
            },

            {
                transform:
                    `translate(${drift}px,
                    ${window.innerHeight+150}px)
                    rotate(${720 + Math.random()*360}deg)`
            }

        ],

        {

            duration: duration * 1000,

            easing: "linear"

        }

    );

    // Remove Petal
    setTimeout(() => {

        petal.remove();

    }, duration * 1000);

}

//========================================
// Generate Petals
//========================================

setInterval(createPetal, 350);

// Initial Petals
for (let i = 0; i < 20; i++) {

    setTimeout(createPetal, i * 150);

}

//========================================
// Wind Effect
//========================================

setInterval(() => {

    document.querySelectorAll(".petal").forEach(petal => {

        const offset = Math.random() * 20 - 10;

        petal.style.marginLeft = offset + "px";

    });

}, 1500);

//========================================
// Pause Animation
//========================================

document.addEventListener("visibilitychange", () => {

    document.querySelectorAll(".petal").forEach(petal => {

        if (document.hidden) {

            petal.style.animationPlayState = "paused";

        }

        else {

            petal.style.animationPlayState = "running";

        }

    });

});

//========================================
// Resize Support
//========================================

window.addEventListener("resize", () => {

    document.querySelectorAll(".petal").forEach(petal => {

        petal.style.left =
            Math.random() * 100 + "vw";

    });

});

console.log("🌸 Petal Animation Loaded");