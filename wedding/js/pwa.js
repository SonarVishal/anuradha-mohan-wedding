/*==================================================
            PWA
            pwa.js
==================================================*/

let deferredPrompt = null;

//==============================================
// Register Service Worker
//==============================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("service-worker.js")
            .then((registration) => {

                console.log(
                    "✅ Service Worker Registered",
                    registration.scope
                );

            })
            .catch((error) => {

                console.error(
                    "❌ Service Worker Registration Failed",
                    error
                );

            });

    });

}

//==============================================
// Install Prompt
//==============================================

const installButton = document.getElementById("install-btn");

window.addEventListener("beforeinstallprompt", (e) => {

    e.preventDefault();

    deferredPrompt = e;

    if (installButton) {

        installButton.style.display = "flex";

    }

});

//==============================================
// Install Button
//==============================================

if (installButton) {

    installButton.addEventListener("click", async () => {

        if (!deferredPrompt) return;

        deferredPrompt.prompt();

        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === "accepted") {

            console.log("🎉 App Installed");

        } else {

            console.log("Installation Cancelled");

        }

        deferredPrompt = null;

        installButton.style.display = "none";

    });

}

//==============================================
// App Installed
//==============================================

window.addEventListener("appinstalled", () => {

    console.log("❤️ Wedding App Installed");

    if (installButton) {

        installButton.style.display = "none";

    }

});

//==============================================
// Detect Offline / Online
//==============================================

window.addEventListener("offline", () => {

    showNetworkStatus("📴 You are offline");

});

window.addEventListener("online", () => {

    showNetworkStatus("🌐 Back Online");

});

//==============================================
// Notification
//==============================================

function showNetworkStatus(message) {

    const toast = document.createElement("div");

    toast.className = "network-toast";

    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 400);

    }, 2500);

}

console.log("📱 PWA Ready");