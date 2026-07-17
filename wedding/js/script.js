/*==================================================
            WEDDING WEBSITE
            script.js
==================================================*/

/*==============================
    Mobile Menu
==============================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuBtn.classList.toggle("active");

    if (menuBtn.classList.contains("active")) {

        menuBtn.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});

/* Close menu after clicking */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuBtn.classList.remove("active");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


/*==============================
    Smooth Scroll
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*==============================
    Navbar Scroll Effect
==============================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(255,255,255,.95)";
        navbar.style.padding = "14px 8%";
        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.08)";

    } else {

        navbar.style.background =
            "rgba(255,255,255,.25)";

        navbar.style.padding = "18px 8%";

        navbar.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.08)";

    }

});


/*==============================
    Scroll To Top Button
==============================*/

const scrollBtn = document.createElement("div");

scrollBtn.id = "scrollTop";

scrollBtn.innerHTML =
    '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollBtn.classList.add("show");

    } else {

        scrollBtn.classList.remove("show");

    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*==============================
    Background Music
==============================*/

const music = document.getElementById("bgMusic");

const musicBtn =
    document.getElementById("music-btn");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (!playing) {

        music.play();

        playing = true;

        musicBtn.innerHTML =
            '<i class="fa-solid fa-pause"></i>';

    }

    else {

        music.pause();

        playing = false;

        musicBtn.innerHTML =
            '<i class="fa-solid fa-music"></i>';

    }

});


/*==============================
    Loader
==============================*/

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("hide");

        }, 1500);

    }

});


/*==============================
    Reveal Animation
==============================*/

const revealItems =
    document.querySelectorAll(

        ".family-card,.event-card,.contact-card,.location-info,.map"

    );

function reveal() {

    revealItems.forEach(item => {

        const windowHeight = window.innerHeight;

        const top = item.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            item.classList.add("fade-up");

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


/*==============================
    Hero Button Pulse
==============================*/

const heroBtn =
    document.querySelector(".hero-btn");

setInterval(() => {

    heroBtn.classList.toggle("pulse");

}, 2500);


/*==============================
    Hero Image Zoom
==============================*/

 


/*==============================
    Floating Hearts
==============================*/

function createHeart() {

    const heart =
        document.createElement("i");

    heart.className =
        "fa-solid fa-heart floating-heart";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 5 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 9000);

}

setInterval(createHeart, 1800);


/*==============================
    Active Navigation
==============================*/

const sections =
    document.querySelectorAll("section");

const navItems =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top =
            section.offsetTop - 180;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") == "#" + current) {

            link.classList.add("active");

        }

    });

});


/*==============================
    Console Message
==============================*/

console.log(

`❤️
Wedding Invitation Website

Designed for:

Anuradha ❤️ Mohan

Made with Love
`

);