
// CHRISTMAS SNOWFALL

const snowContainer = document.getElementById("snow");

function createSnowflake() {
    const snowflake = document.createElement("span");

    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = (Math.random() * 8 + 7) + "px";
    snowflake.style.animationDuration = (Math.random() * 7 + 7) + "s";
    snowflake.style.opacity = Math.random() * 0.5 + 0.2;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 15000);
}

setInterval(createSnowflake, 500);


// ENVELOPE INTERACTION

const openButton = document.getElementById("openButton");
const envelopeArea = document.getElementById("envelopeArea");

openButton.addEventListener("click", () => {
    envelopeArea.classList.add("opening");

    openButton.textContent = "A little something for you...";
});

/* ENVELOPE ANIMATION */

.envelope {
    transition: transform 0.7s ease;
}

.envelope-area.opening .envelope {
    transform: translateY(-15px) scale(1.08);
}

.envelope-area.opening .envelope-flap {
    transform: rotateX(180deg);
    transform-origin: top;
    transition: transform 0.7s ease;
}

.envelope-area.opening .seal {
    opacity: 0;
    transition: opacity 0.3s ease;
}

