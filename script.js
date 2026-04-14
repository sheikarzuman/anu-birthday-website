// Reveal sections softly as they scroll into view.
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// Add a gentle floating motion to the hero title.
const animatedTitle = document.querySelector(".animated-title");

window.addEventListener("pointermove", (event) => {
  if (!animatedTitle) {
    return;
  }

  const xOffset = (event.clientX / window.innerWidth - 0.5) * 10;
  const yOffset = (event.clientY / window.innerHeight - 0.5) * 10;

  animatedTitle.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
});

// Wire the music button so it works as soon as you add an MP3 source in index.html.
const musicToggle = document.querySelector(".music-toggle");
const musicStatus = document.querySelector(".music-status");
const birthdaySong = document.querySelector("#birthday-song");
const birthdaySource = birthdaySong?.querySelector("source");
const hasSong = Boolean(birthdaySource?.getAttribute("src"));

if (musicToggle && musicStatus && birthdaySong) {
  if (!hasSong) {
    musicToggle.classList.add("is-disabled");
    musicToggle.addEventListener("click", () => {
      musicStatus.textContent = "Add your song file in index.html, then this button will play it.";
    });
  } else {
    musicToggle.addEventListener("click", async () => {
      if (birthdaySong.paused) {
        try {
          await birthdaySong.play();
          musicToggle.textContent = musicToggle.dataset.playingLabel;
          musicStatus.textContent = "Now playing your song.";
        } catch (error) {
          musicStatus.textContent = "Tap again after interacting if the browser blocked playback.";
        }
      } else {
        birthdaySong.pause();
        musicToggle.textContent = musicToggle.dataset.defaultLabel;
        musicStatus.textContent = "Song paused.";
      }
    });

    birthdaySong.addEventListener("ended", () => {
      musicToggle.textContent = musicToggle.dataset.defaultLabel;
      musicStatus.textContent = "Song finished.";
    });
  }
}
