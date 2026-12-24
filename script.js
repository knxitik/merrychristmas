
document.addEventListener("DOMContentLoaded", () => {
  const pages = Array.from(
    { length: 5 },
    (_, index) => document.getElementById(`page${index + 1}`)
  );

  const dots = [...document.querySelectorAll(".dot")];

  const openEnvelope = document.getElementById("openEnvelope");
  const envelope = openEnvelope?.querySelector(".envelope");

  const openLetter = document.getElementById("openLetter");
  const finishLetter = document.getElementById("finishLetter");
  const musicNext = document.getElementById("musicNext");
  const replay = document.getElementById("replay");

  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");

  let currentPage = 0;
  let locked = false;
  let countdownInterval = null;

  // Verify the required HTML structure.
  if (pages.some(page => !page)) {
    console.error("Missing page element. Check page1 through page5.");
    return;
  }

  if (!openEnvelope || !envelope) {
    console.error("Envelope button or .envelope element is missing.");
    return;
  }

  // Keep exactly one page active.
  function updateDots(index) {
    dots.forEach((dot, i) => {
      dot.classList.toggle("active-dot", i === index);
    });
  }

  // Navigate between pages.
  function showPage(nextPage) {
    if (
      locked ||
      nextPage < 0 ||
      nextPage >= pages.length ||
      nextPage === currentPage
    ) {
      return;
    }

    locked = true;

    const previousPage = currentPage;

    pages[previousPage].classList.remove("active");
    pages[previousPage].classList.add("exit");

    window.setTimeout(() => {
      pages[previousPage].classList.remove("exit");
      pages[nextPage].classList.add("active");

      currentPage = nextPage;
      updateDots(currentPage);

      locked = false;

      if (currentPage === 4) {
        startCountdown();
      }
    }, 500);
  }

  // OPEN ENVELOPE.
  openEnvelope.addEventListener("click", () => {
    if (locked || currentPage !== 0) return;

    locked = true;
    openEnvelope.disabled = true;

    envelope.classList.add("opening");

    window.setTimeout(() => {
      const previousPage = pages[0];
      const nextPage = pages[1];

      previousPage.classList.remove("active");
      previousPage.classList.add("exit");

      window.setTimeout(() => {
        previousPage.classList.remove("exit");
        nextPage.classList.add("active");

        currentPage = 1;
        updateDots(currentPage);

        locked = false;
        openEnvelope.disabled = false;
      }, 500);

    }, 2400);
  });

  // OPEN THE LITTLE NOTE.
  openLetter?.addEventListener("click", () => {
    showPage(2);
  });

  // FINISH THE LETTER.
  finishLetter?.addEventListener("click", () => {
    showPage(3);
  });

  // MUSIC TO COUNTDOWN.
  musicNext?.addEventListener("click", () => {
    showPage(4);
  });

  // ANNIVERSARY COUNTDOWN.
  function updateCountdown() {
    const anniversary = new Date(2026, 11, 31, 0, 0, 0);
    const now = new Date();

    const difference = anniversary.getTime() - now.getTime();

    if (difference <= 0) {
      daysElement.textContent = "00";
      hoursElement.textContent = "00";
      minutesElement.textContent = "00";
      secondsElement.textContent = "00";

      clearInterval(countdownInterval);
      countdownInterval = null;
      return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
  }

  function startCountdown() {
    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
      return;
    }

    if (countdownInterval) return;

    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
  }

  // REPLAY.
  replay?.addEventListener("click", () => {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    locked = false;
    currentPage = 0;

    envelope.classList.remove("opening");

    pages.forEach((page, index) => {
      page.classList.remove("active", "exit");

      if (index === 0) {
        page.classList.add("active");
      }
    });

    updateDots(0);
  });

  // KEYBOARD NAVIGATION.
  document.addEventListener("keydown", event => {
    const target = event.target;

    if (
      target instanceof HTMLElement &&
      target.closest("button, input, textarea, select, iframe")
    ) {
      return;
    }

    if (currentPage === 2) {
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

  // INITIAL STATE.
  pages.forEach((page, index) => {
    page.classList.toggle("active", index === 0);
    page.classList.remove("exit");
  });

  updateDots(0);
});
