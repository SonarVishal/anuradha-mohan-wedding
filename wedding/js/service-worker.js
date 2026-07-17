/*=========================================
        SERVICE WORKER
=========================================*/

const CACHE_NAME = "wedding-v1";

const FILES_TO_CACHE = [

    "./",

    "./index.html",

    "./manifest.json",

    "./css/style.css",

    "./css/responsive.css",

    "./css/animations.css",

    "./js/script.js",

    "./js/countdown.js",

    "./js/music.js",

    "./js/petals.js",

    "./js/pwa.js",

    "./images/hero.jpg",

    "./music/wedding-song.mp3"

];


/*=========================================
Install
=========================================*/

self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)

        .then(cache => {

            return cache.addAll(FILES_TO_CACHE);

        })

    );

    self.skipWaiting();

});


/*=========================================
Activate
=========================================*/

self.addEventListener("activate", event => {

    event.waitUntil(

        caches.keys()

        .then(keys =>

            Promise.all(

                keys.map(key => {

                    if (key !== CACHE_NAME) {

                        return caches.delete(key);

                    }

                })

            )

        )

    );

    self.clients.claim();

});


/*=========================================
Fetch
=========================================*/

self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)

        .then(response => {

            return response || fetch(event.request);

        })

    );

});

