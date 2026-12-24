
document.addEventListener("DOMContentLoaded", () => {
  // PAGE ELEMENTS
  const pages = [
    document.getElementById("page1"),
    document.getElementById("page2"),
    document.getElementById("page3"),
    document.getElementById("page4"),
    document.getElementById("page5")
  ];

  const dots = [...document.querySelectorAll(".dot")];

  // BUTTONS
  const openEnvelope = document.getElementById("openEnvelope");
  const openLetter = document.getElementById("openLetter");
  const finishLetter = document.getElementById("finishLetter");
  const musicNext = document.getElementById("musicNext");
  const replay = document.getElementById("replay");

  // ENVELOPE
  const envelope = document.querySelector(".envelope");

  // COUNTDOWN ELEMENTS
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  let currentPage = 0;
  let locked = false;
  let countdownInterval = null;

  // CHECK THAT THE HTML STRUCTURE EXISTS
  if (pages.some(page => !page)) {
    console.error("One or more page elements are missing.");
    return;
  }

  // PAGE TRANSITION
  function showPage(nextPage) {
    if (
      locked ||
      nextPage === currentPage ||
      nextPage < 0 ||
      nextPage >= pages.length
    ) {
      return;
    }

    locked = true;

    const previousPage = currentPage;

    pages[previousPage].classList.remove("active");
    pages[previousPage].classList.add("exit");

    setTimeout(() => {
      pages[previousPage].classList.remove("exit");

      pages[nextPage].classList.add("active");

      // UPDATE PROGRESS DOTS
      dots.forEach((dot, index) => {
        dot.classList.toggle("active-dot", index === nextPage);
      });

      currentPage = nextPage;
      locked = false;

      // START COUNTDOWN WHEN THE FINAL PAGE OPENS
      if (nextPage === 4) {
        startCountdown();
      }
    }, 550);
  }

  // ENVELOPE OPENING
  if (openEnvelope && envelope) {
    openEnvelope.addEventListener("click", () => {
      if (locked || currentPage !== 0) return;

      locked = true;
      envelope.classList.add("opening");

      setTimeout(() => {
        locked = false;
        showPage(1);
      }, 1000);
    });
  }

  // OPEN THE LITTLE NOTE
  if (openLetter) {
    openLetter.addEventListener("click", () => {
      showPage(2);
    });
  }

  // FINISH READING THE LETTER
  if (finishLetter) {
    finishLetter.addEventListener("click", () => {
      showPage(3);
    });
  }

  // MOVE FROM MUSIC TO COUNTDOWN
  if (musicNext) {
    musicNext.addEventListener("click", () => {
      showPage(4);
    });
  }

  // COUNTDOWN
  function updateCountdown() {
    // Anniversary: 31 December 2026, midnight (local time)
    const anniversary = new Date(2026, 11, 31, 0, 0, 0);
    const now = new Date();

    const difference = anniversary.getTime() - now.getTime();

    if (difference <= 0) {
      if (daysElement) daysElement.textContent = "00";
      if (hoursElement) hoursElement.textContent = "00";
      if (minutesElement) minutesElement.textContent = "00";
      if (secondsElement) secondsElement.textContent = "00";

      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );
    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );
    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    if (daysElement) {
      daysElement.textContent = String(days).padStart(2, "0");
    }

    if (hoursElement) {
      hoursElement.textContent = String(hours).padStart(2, "0");
    }

    if (minutesElement) {
      minutesElement.textContent = String(minutes).padStart(2, "0");
    }

    if (secondsElement) {
      secondsElement.textContent = String(seconds).padStart(2, "0");
    }
  }

  function startCountdown() {
    if (countdownInterval) return;

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);
  }

  // REPLAY THE EXPERIENCE
  if (replay) {
    replay.addEventListener("click", () => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
      }

      envelope?.classList.remove("opening");

      pages.forEach((page, index) => {
        page.classList.remove("active", "exit");

        if (index === 0) {
          page.classList.add("active");
        }
      });

      dots.forEach((dot, index) => {
        dot.classList.toggle("active-dot", index === 0);
      });

      currentPage = 0;
      locked = false;
    });
  }

  // KEYBOARD NAVIGATION
  document.addEventListener("keydown", (event) => {
    // Ignore keyboard navigation while typing or using controls.
    if (
      event.target.closest("button, input, textarea, select, iframe")
    ) {
      return;
    }

    // Do not interfere with scrolling through the letter.
    if (
      currentPage === 2 &&
      ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)
    ) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      showPage(currentPage + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPage(currentPage - 1);
    }
  });

  // INITIAL STATE
  dots.forEach((dot, index) => {
    dot.classList.toggle("active-dot", index === 0);
  });

});
