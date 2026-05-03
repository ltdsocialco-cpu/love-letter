// Elements
const envelope = document.getElementById("envelope");
const letterContainer = document.getElementById("letterContainer");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

// 🔊 Restore music position (if coming back)
window.addEventListener("load", () => {
  const savedTime = localStorage.getItem("musicTime");

  if (savedTime) {
    music.currentTime = savedTime;
  }
});

// 💌 Click envelope → open + show letter
envelope.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    document.querySelector(".envelope-wrapper").style.display = "none";
    letterContainer.classList.remove("hidden");

    // Play music
    music.play().catch(() => {
      document.body.addEventListener("click", () => {
        music.play();
      });
    });

    // Unfold animation
    setTimeout(() => {
      letter.classList.add("show");
    }, 200);

  }, 800);
});

// 🎵 Save music position continuously
setInterval(() => {
  if (!music.paused) {
    localStorage.setItem("musicTime", music.currentTime);
  }
}, 1000);

// 🌹 Go to bouquet page
document.getElementById("next-btn").addEventListener("click", () => {
  window.location.href = "bouquet.html";
});

// 🎵 MUSIC (smooth continuation)
const music = document.getElementById("music");

window.addEventListener("load", () => {
  const savedTime = localStorage.getItem("musicTime");

  if (savedTime) {
    music.currentTime = savedTime;
  }

  music.play().catch(() => {
    document.body.addEventListener("click", () => {
      music.play();
    });
  });
});

// Save music position
setInterval(() => {
  if (!music.paused) {
    localStorage.setItem("musicTime", music.currentTime);
  }
}, 1000);


// 🌸 PETALS (aesthetic, slow)
const petalsContainer = document.getElementById("petals");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  petal.style.left = Math.random() * window.innerWidth + "px";

  // slow fall = aesthetic
  petal.style.animationDuration = (6 + Math.random() * 4) + "s";

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 10000);
}

// fewer petals for clean look
setInterval(createPetal, 700);


// 💌 BACK BUTTON
function goBack() {
  window.location.href = "index.html";
}