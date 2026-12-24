
document.addEventListener("DOMContentLoaded", () => {

    const openButton = document.getElementById("openButton");
    const hero = document.getElementById("hero");
    const content = document.getElementById("content");
    const envelopeArea = document.getElementById("envelopeArea");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ENVELOPE OPENING */

    let letterOpened = false;

    if (openButton && hero && content && envelopeArea) {

        openButton.addEventListener("click", () => {

            if (letterOpened) return;

            letterOpened = true;
            openButton.disabled = true;
            openButton.textContent = "Opening your letter...";

            envelopeArea.classList.add("opening");

            const revealDelay = reducedMotion ? 50 : 1400;

            setTimeout(() => {

                hero.classList.add("hidden");
                content.classList.remove("hidden");

                window.scrollTo({
                    top: 0,
                    behavior: reducedMotion ? "auto" : "smooth"
                });

            }, revealDelay);

        });

    }

    /* SNOWFALL */

    const snowContainer = document.getElementById("snow");

    if (snowContainer && !reducedMotion) {

        function createSnowflake() {

            const snowflake = document.createElement("span");

            snowflake.className = "snowflake";
            snowflake.textContent = "❄";

            snowflake.style.left = Math.random() * 100 + "vw";
            snowflake.style.fontSize =
                (Math.random() * 9 + 8) + "px";

            const duration = Math.random() * 5 + 6;

            snowflake.style.animationDuration = duration + "s";

            snowContainer.appendChild(snowflake);

            setTimeout(() => {
                snowflake.remove();
            }, duration * 1000);

        }

        setInterval(createSnowflake, 450);

    }

    /* ANNIVERSARY COUNTDOWN */

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const countdownEnding = document.querySelector(".countdown-ending");

    // December 31, 2026 at midnight, local time.
    const anniversaryDate = new Date(2026, 11, 31, 0, 0, 0);

    function updateCountdown() {

        if (
            !daysElement ||
            !hoursElement ||
            !minutesElement ||
            !secondsElement
        ) return;

        const now = new Date();
        const difference = anniversaryDate.getTime() - now.getTime();

        if (difference <= 0) {

            daysElement.textContent = "00";
            hoursElement.textContent = "00";
            minutesElement.textContent = "00";
            secondsElement.textContent = "00";

            if (countdownEnding) {
                countdownEnding.textContent =
                    "It's our anniversary! Here's to us. ♡";
            }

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

});
