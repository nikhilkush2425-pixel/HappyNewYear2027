
 // ===============================
 // HAPPY NEW YEAR 2027
 // LANGUAGE SETTINGS
 // ===============================

const targetDate = new Date(2027, 0, 1, 0, 0, 0).getTime();

let currentLanguage = localStorage.getItem("siteLanguage") || "en";
let currentReceiver = "";
let currentSender = "";
let cardBlob = null;

function applyLanguage(language) {

    currentLanguage = language;
    localStorage.setItem("siteLanguage", language);

    document.documentElement.lang = language;

    // Change all website text
    document.querySelectorAll("[data-en][data-hi]").forEach(element => {
        element.textContent = language === "hi"
            ? element.dataset.hi
            : element.dataset.en;
    });

    // Change input placeholders
    document.querySelectorAll(
        "[data-en-placeholder][data-hi-placeholder]"
    ).forEach(element => {
        element.placeholder = language === "hi"
            ? element.dataset.hiPlaceholder
            : element.dataset.enPlaceholder;
    });

    // Language button
    const languageBtn = document.getElementById("languageBtn");

    if (languageBtn) {
        languageBtn.textContent = language === "en" ? "हिंदी" : "English";
    }

    // Greeting card names
    const wishReceiver = document.getElementById("wishReceiver");
    const wishSender = document.getElementById("wishSender");

    if (wishReceiver && currentReceiver) {
        wishReceiver.textContent = language === "hi"
            ? "प्रिय " + currentReceiver + ","
            : "Dear " + currentReceiver + ",";
    }

    if (wishSender && currentSender) {
        wishSender.textContent = currentSender;
    }

    // Personal greeting
    const visitorName = document.getElementById("visitorName");
    const personalGreeting = document.getElementById("personalGreeting");

    if (visitorName && personalGreeting && visitorName.value.trim()) {
        personalGreeting.textContent = language === "hi"
            ? "🎉 नववर्ष २०२७ की शुभकामनाएँ, " + visitorName.value.trim() + "! 🎉"
            : "🎉 Happy New Year 2027, " + visitorName.value.trim() + "! 🎉";
    }

    // Countdown finished message
    if (targetDate <= Date.now()) {
        const message = document.getElementById("countdownMessage");

        if (message) {
            message.textContent = language === "hi"
                ? "🎉 नववर्ष २०२७ की हार्दिक शुभकामनाएँ! 🎉"
                : "🎉 HAPPY NEW YEAR 2027! 🎉";
        }
    }

    updateMusicButton();

    // Old PNG will be regenerated in selected language
    cardBlob = null;
}

// Language button
const languageBtn = document.getElementById("languageBtn");

if (languageBtn) {
    languageBtn.addEventListener("click", function () {
        applyLanguage(currentLanguage === "en" ? "hi" : "en");
    });
}


// ===============================
// COUNTDOWN
// ===============================

function updateCountdown() {

    const now = Date.now();
    const difference = targetDate - now;

    if (difference <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.getElementById("countdownMessage").textContent =
            currentLanguage === "hi"
                ? "🎉 नववर्ष २०२७ की हार्दिक शुभकामनाएँ! 🎉"
                : "🎉 HAPPY NEW YEAR 2027! 🎉";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// ===============================
// GOLDEN FLOATING PARTICLES
// ===============================

const particleContainer = document.createElement("div");
particleContainer.className = "particles";
document.body.appendChild(particleContainer);

for (let i = 0; i < 60; i++) {

    const particle = document.createElement("span");
    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 4 + "s";
    particle.style.animationDuration = (2 + Math.random() * 4) + "s";

    particleContainer.appendChild(particle);
}


// ===============================
// SHARE WEBSITE
// ===============================

const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {

    shareBtn.addEventListener("click", async function () {

        const shareData = {
            title: currentLanguage === "hi"
                ? "नववर्ष २०२७"
                : "Happy New Year 2027",

            text: currentLanguage === "hi"
                ? "आपको नववर्ष २०२७ की हार्दिक शुभकामनाएँ! ✨"
                : "Wishing you a wonderful Happy New Year 2027! ✨",

            url: window.location.href
        };

        try {

            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(
                    shareData.text + "\n" + shareData.url
                );

                alert(currentLanguage === "hi"
                    ? "वेबसाइट का पता कॉपी हो गया!"
                    : "Website link copied!");
            }

        } catch (error) {
            console.log("Sharing cancelled or unavailable.");
        }

    });
}



// ===============================
// GOLDEN FIREWORKS ANIMATION
// INSTANT START
// ===============================

(() => {
    const canvas = document.getElementById("fireworksCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let fireworks = [];
    let particles = [];
    let lastLaunch = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Firework {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height;
            this.targetY = Math.random() * canvas.height * 0.5;
            this.speed = 5 + Math.random() * 2;
        }

        update() {
            this.y -= this.speed;

            if (this.y <= this.targetY) {
                this.explode();
                return false;
            }
            return true;
        }

        explode() {
            const colors = [
                "#FFD700", "#FF1744", "#00BFFF",
                "#39FF14", "#FF00FF", "#FF69B4",
                "#00FFFF", "#FF8C00", "#FFFFFF"
            ];

            for (let i = 0; i < 90; i++) {
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 4 + 1;

                particles.push({
                    x: this.x,
                    y: this.y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 60,
                    size: Math.random() * 3 + 1,
                    color: colors[Math.floor(Math.random() * colors.length)]
                });
            }
        }
    }

    function launchFireworks(count = 3) {
        for (let i = 0; i < count; i++) {
            fireworks.push(new Firework());
        }
    }

    function animate(timestamp) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (timestamp - lastLaunch > 700) {
            launchFireworks(2);
            lastLaunch = timestamp;
        }

        fireworks = fireworks.filter(f => f.update());

        particles = particles.filter(p => p.life > 0);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.025;
            p.life--;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.globalAlpha = p.life / 60;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        requestAnimationFrame(animate);
    }

    // Page load hote hi fireworks launch
    launchFireworks(6);
    requestAnimationFrame(animate);

})();



// ===============================
// SURPRISE POPUP
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const surpriseBtn = document.getElementById("surpriseBtn");
    const surprisePopup = document.getElementById("surprisePopup");
    const closeSurprise = document.getElementById("closeSurprise");

    if (!surpriseBtn || !surprisePopup || !closeSurprise) return;

    surpriseBtn.addEventListener("click", function () {
        surprisePopup.style.display = "flex";
    });

    closeSurprise.addEventListener("click", function () {
        surprisePopup.style.display = "none";
    });

    surprisePopup.addEventListener("click", function (event) {
        if (event.target === surprisePopup) {
            surprisePopup.style.display = "none";
        }
    });

});


// ===============================
// PERSONAL NEW YEAR GREETING
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const wishBtn = document.getElementById("wishBtn");
    const visitorName = document.getElementById("visitorName");
    const personalGreeting = document.getElementById("personalGreeting");

    if (!wishBtn || !visitorName || !personalGreeting) return;

    wishBtn.addEventListener("click", function () {

        const name = visitorName.value.trim();

        if (!name) {
            personalGreeting.textContent = currentLanguage === "hi"
                ? "कृपया अपना नाम लिखें!"
                : "Please enter your name! 😊";

            return;
        }

        personalGreeting.textContent = currentLanguage === "hi"
            ? "🎉 नववर्ष २०२७ की शुभकामनाएँ, " + name + "! 🎉"
            : "🎉 Happy New Year 2027, " + name + "! 🎉";

    });

});


// ===============================
// GREETING CARD - PNG
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const createBtn = document.getElementById("createCardBtn");
    const senderInput = document.getElementById("senderName");
    const receiverInput = document.getElementById("receiverName");
    const preview = document.getElementById("cardPreview");
    const card = document.querySelector(".wish-card");
    const downloadBtn = document.getElementById("downloadCardBtn");
    const whatsappBtn = document.getElementById("whatsappCardBtn");

    if (!createBtn || !senderInput || !receiverInput ||
        !preview || !card || !downloadBtn || !whatsappBtn) return;

    async function generatePNG() {

        if (typeof html2canvas === "undefined") {

            alert(currentLanguage === "hi"
                ? "तस्वीर बनाने की सुविधा उपलब्ध नहीं है। कृपया वेबसाइट दोबारा खोलें।"
                : "Image library not loaded. Please refresh the website.");

            return null;
        }

        const canvas = await html2canvas(card, {
            scale: 3,
            backgroundColor: "#080604",
            useCORS: true
        });

        return new Promise(resolve => {
            canvas.toBlob(blob => resolve(blob), "image/png");
        });
    }

    // CREATE CARD
    createBtn.addEventListener("click", async function () {

        const sender = senderInput.value.trim();
        const receiver = receiverInput.value.trim();

        if (!sender || !receiver) {

            alert(currentLanguage === "hi"
                ? "कृपया दोनों नाम लिखें!"
                : "Please enter both names!");

            return;
        }

        currentSender = sender;
        currentReceiver = receiver;

        document.getElementById("wishSender").textContent = sender;

        document.getElementById("wishReceiver").textContent =
            currentLanguage === "hi"
                ? "प्रिय " + receiver + ","
                : "Dear " + receiver + ",";

        preview.style.display = "block";

        preview.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        createBtn.disabled = true;

        createBtn.textContent = currentLanguage === "hi"
            ? "तस्वीर बनाई जा रही है..."
            : "Creating PNG...";

        try {

            cardBlob = await generatePNG();

            if (!cardBlob) {
                alert(currentLanguage === "hi"
                    ? "तस्वीर नहीं बन पाई!"
                    : "PNG could not be created!");
            } else {
                alert(currentLanguage === "hi"
                    ? "आपकी शुभकामना तस्वीर तैयार है! 🎉"
                    : "Your New Year PNG Card is Ready! 🎉");
            }

        } catch (error) {

            console.error(error);

            alert(currentLanguage === "hi"
                ? "तस्वीर बनाने में समस्या हुई!"
                : "Unable to create PNG card!");
        }

        createBtn.disabled = false;

        createBtn.textContent = currentLanguage === "hi"
            ? "✨ शुभकामना संदेश बनाएँ"
            : "✨ Create New Year Wish";

    });


    // DOWNLOAD CARD
    downloadBtn.addEventListener("click", async function () {

        try {

            if (!cardBlob) {
                cardBlob = await generatePNG();
            }

            if (!cardBlob) return;

            const imageURL = URL.createObjectURL(cardBlob);
            const link = document.createElement("a");

            link.href = imageURL;
            link.download = "Happy-New-Year-2027.png";

            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(imageURL), 2000);

        } catch (error) {

            console.error(error);

            alert(currentLanguage === "hi"
                ? "तस्वीर डाउनलोड नहीं हो पाई!"
                : "PNG download failed!");
        }

    });


    // WHATSAPP SHARE
    whatsappBtn.addEventListener("click", async function () {

        try {

            if (!cardBlob) {

                alert(currentLanguage === "hi"
                    ? "पहले शुभकामना संदेश बनाएँ!"
                    : "Please create your greeting card first!");

                return;
            }

            const imageFile = new File(
                [cardBlob],
                "Happy-New-Year-2027.png",
                { type: "image/png" }
            );

            if (navigator.canShare &&
                navigator.canShare({ files: [imageFile] })) {

                await navigator.share({
                    files: [imageFile],
                    title: currentLanguage === "hi"
                        ? "नववर्ष २०२७"
                        : "Happy New Year 2027",

                    text: currentLanguage === "hi"
                        ? "🎉 नववर्ष २०२७ की हार्दिक शुभकामनाएँ! 🎉"
                        : "🎉 Happy New Year 2027! 🎉"
                });

            } else {

                const imageURL = URL.createObjectURL(cardBlob);
                const link = document.createElement("a");

                link.href = imageURL;
                link.download = "Happy-New-Year-2027.png";
                link.click();

                setTimeout(() => URL.revokeObjectURL(imageURL), 2000);

                const message = currentLanguage === "hi"
                    ? "🎉 नववर्ष २०२७ की हार्दिक शुभकामनाएँ! 🎉"
                    : "🎉 Happy New Year 2027! 🎉";

                window.open(
                    "https://wa.me/?text=" + encodeURIComponent(message),
                    "_blank"
                );

                alert(currentLanguage === "hi"
                    ? "तस्वीर डाउनलोड हो गई! इसे व्हाट्सऐप पर जोड़कर भेजें।"
                    : "PNG downloaded! Attach this photo in WhatsApp.");
            }

        } catch (error) {

            if (error.name !== "AbortError") {

                console.error(error);

                alert(currentLanguage === "hi"
                    ? "साझा नहीं हो पाया। तस्वीर डाउनलोड करें।"
                    : "WhatsApp sharing failed. Please download the PNG.");
            }
        }

    });

});


// ===============================
// MUSIC + FIREWORKS SOUND
// ONE PLAY / PAUSE BUTTON
// ===============================

const fireworksSound = document.getElementById("celebrationMusic");
const celebrationSong = document.getElementById("celebrationSong");
const musicBtn = document.getElementById("musicBtn");

function updateMusicButton() {

    if (!musicBtn) return;

    const playing = celebrationSong && !celebrationSong.paused &&
                    fireworksSound && !fireworksSound.paused;

    musicBtn.textContent = currentLanguage === "hi"
        ? (playing ? "⏸ संगीत रोकें" : "🎵 संगीत चलाएँ")
        : (playing ? "⏸ Pause Music" : "🎵 Play Music");
}

if (fireworksSound && celebrationSong && musicBtn) {

    fireworksSound.volume = 0.35;
    celebrationSong.volume = 0.65;

    // Try autoplay
    Promise.all([
        fireworksSound.play(),
        celebrationSong.play()
    ]).then(() => {
        updateMusicButton();
    }).catch(() => {
        updateMusicButton();
    });

    // Single click control
    musicBtn.addEventListener("click", async function () {

        if (celebrationSong.paused || fireworksSound.paused) {

            try {

                await Promise.all([
                    fireworksSound.play(),
                    celebrationSong.play()
                ]);

            } catch (error) {
                console.log("Audio could not start:", error);
            }

        } else {

            fireworksSound.pause();
            celebrationSong.pause();

        }

        updateMusicButton();

    });
}


// ===============================
// APPLY SAVED LANGUAGE
// ===============================

applyLanguage(currentLanguage);
