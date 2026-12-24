
// ======================================
// CHRISTMAS FOR KEERTHI
// ======================================


// 1. SNOWFALL

const snowContainer = document.getElementById("snow");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createSnowflake() {

    if (reducedMotion) return;

    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize =
        (Math.random() * 8 + 7) + "px";

    const duration = Math.random() * 7 + 8;

    snowflake.style.animationDuration = duration + "s";
    snowflake.style.opacity = Math.random() * 0.4 + 0.2;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, duration * 1000);
}

if (!reducedMotion) {
    setInterval(createSnowflake, 450);
}


// 2. ENVELOPE OPENING

const openButton = document.getElementById("openButton");
const envelopeArea = document.getElementById("envelopeArea");

const hero = document.getElementById("hero");
const content = document.getElementById("content");

let letterOpened = false;

openButton.addEventListener("click", () => {

    if (letterOpened) return;

    letterOpened = true;

    openButton.disabled = true;
    openButton.textContent = "Opening your letter...";

    envelopeArea.classList.add("opening");

    setTimeout(() => {

        hero.classList.add("hidden");

        content.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    }, reducedMotion ? 0 : 1100);

});


// 3. ANNIVERSARY COUNTDOWN

// Change this date if your anniversary date is different.

const anniversaryDate = new Date(
    2026, 11, 31, 0, 0, 0
);

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownEnding = document.getElementById("countdownEnding");

function updateCountdown() {

    const now = new Date();

    const difference = anniversaryDate.getTime() - now.getTime();

    if (difference <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownEnding.textContent =
            "It's our anniversary! Here's to us. ♡";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();

setInterval(updateCountdown, 1000);
