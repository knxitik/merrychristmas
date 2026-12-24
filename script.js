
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

/* THE LETTER */

.letter {
    width: min(650px, 100%);
    margin: 65px auto 40px;
    padding: clamp(25px, 6vw, 65px);
    background: var(--paper);
    color: #59483f;
    text-align: left;
    border: 1px solid #e9dfd1;
    box-shadow: 0 15px 50px #452d2d12;
    position: relative;
    animation: letterReveal 1.2s ease both;
}

.letter-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: var(--muted);
    font-size: 10px;
    letter-spacing: 3px;
    margin-bottom: 55px;
}

.letter-top span:last-child {
    color: var(--burgundy);
    font-size: 23px;
}

.letter h2 {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 400;
    font-style: italic;
    color: var(--burgundy);
    margin-bottom: 35px;
}

.letter-content {
    font-family: 'Playfair Display', serif;
    font-size: 16px;
    line-height: 2.1;
    color: #59483f;
}

.letter-content p {
    margin-bottom: 25px;
}

.letter-signoff {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    margin-top: 45px;
    color: var(--muted);
    font-size: 13px;
}

.signoff-name {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    font-style: italic;
    color: var(--burgundy);
}

.letter-bottom {
    margin-top: 55px;
    padding-top: 20px;
    border-top: 1px solid #eadfd0;
    text-align: center;
    font-size: 9px;
    letter-spacing: 3px;
    color: var(--muted);
}

.hidden {
    display: none;
}

@keyframes letterReveal {
    from {
        opacity: 0;
        transform: translateY(35px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@media (max-width: 480px) {
    .letter {
        padding: 28px 22px;
        margin-top: 45px;
    }

    .letter-content {
        font-size: 15px;
        line-height: 2;
    }

    .letter h2 {
        font-size: 27px;
    }
}

