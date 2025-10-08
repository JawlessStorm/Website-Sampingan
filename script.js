console.log("🎉 Script.js berhasil terbaca!");


function createLove() {
  const hero = document.querySelector(".hero-wrapper");
  const love = document.createElement("div");
  love.classList.add("love");
  love.innerHTML = "❤";
  love.style.left = Math.random() * 100 + "vw";
  love.style.fontSize = Math.random() * 10 + 15 + "px";
  love.style.animationDuration = Math.random() * 3 + 3 + "s";

  hero.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 6000);
}
setInterval(createLove, 400);

// Efek Surat fade in
function animateLetter() {
  const paras = document.querySelectorAll(".letter p");
  paras.forEach((p, i) => {
    setTimeout(() => {
      p.classList.add("show");
    }, i * 800);
  });
}
window.addEventListener("load", animateLetter);

// Efek Scroll reveal for gallery
function revealOnScroll() {
  const items = document.querySelectorAll(".gallery-item");
  items.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < window.innerHeight - 50) {
      item.classList.add("show");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

// Modal foto dengan bintang
function openModal(img) {
  var modal = document.getElementById("imageModal");
  var modalImg = document.getElementById("modalImg");
  var captionText = document.getElementById("caption");

  modal.style.display = "block";
  modalImg.src = img.src;
  captionText.innerHTML = img.alt;

  for (let i = 0; i < 15; i++) {
    const star = document.createElement("div");
    star.classList.add("star-effect");
    star.style.left = Math.random() * 80 + 10 + "%";
    star.style.top = Math.random() * 80 + 10 + "%";
    document.querySelector(".modal").appendChild(star);
    setTimeout(() => star.remove(), 2500);
  }
}
function closeModal() {
  document.getElementById("imageModal").style.display = "none";
}
// Modal untuk video
function openVideoModal(src) {
  const modal = document.getElementById("videoModal");
  const modalVideo = document.getElementById("modalVideo");
  
  modal.style.display = "block";
  modalVideo.src = src;
  modalVideo.play();
}

function closeVideoModal() {
  const modal = document.getElementById("videoModal");
  const modalVideo = document.getElementById("modalVideo");

  modal.style.display = "none";
  modalVideo.pause();
  modalVideo.src = ""; // reset src biar gak tetap play di background
}


document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("audio");
  const playPauseBtn = document.getElementById("playPause");
  const progress = document.getElementById("progress");
  const currentTimeEl = document.getElementById("currentTime");
  const durationEl = document.getElementById("duration");
  const volumeSlider = document.getElementById("volume");
  const coverImg = document.querySelector(".cover img");

  if (!audio || !playPauseBtn) {
    console.error("❌ Audio player elements not found in DOM");
    return;
  }

  function formatTime(sec) {
    if (isNaN(sec)) return "0:00";
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }

  audio.addEventListener("loadedmetadata", () => {
    console.log("🔎 Duration raw:", audio.duration);
    durationEl.textContent = formatTime(audio.duration);
    progress.max = Math.floor(audio.duration);
  });

  audio.addEventListener("timeupdate", () => {
    progress.value = Math.floor(audio.currentTime);
    currentTimeEl.textContent = formatTime(audio.currentTime);
  });

  playPauseBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
      playPauseBtn.textContent = "⏸";
      coverImg.classList.add("playing");
    } else {
      audio.pause();
      playPauseBtn.textContent = "▶";
      coverImg.classList.remove("playing");
    }
  });

  progress.addEventListener("input", () => {
    audio.currentTime = progress.value;
  });

  volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value / 100;
  });

  audio.addEventListener("ended", () => {
    playPauseBtn.textContent = "▶";
    coverImg.classList.remove("playing");
  });
});


// Floating hearts for pre-footer
function createFloatingHeart() {
  const container = document.querySelector(".floating-hearts");
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 10 + 15 + "px";
  heart.style.animationDuration = Math.random() * 4 + 3 + "s";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}
setInterval(createFloatingHeart, 600);

// Interactive Love Letter (Click sentence to play song)
document.addEventListener("DOMContentLoaded", () => {
  const playableTexts = document.querySelectorAll(".playable");
  let currentAudio = null;

  playableTexts.forEach(span => {
    span.addEventListener("click", () => {
      // Hilangkan highlight sebelumnya
      playableTexts.forEach(el => el.classList.remove("active"));

      // Jika lagu yang sama sedang diputar → stop
      if (currentAudio && currentAudio.dataset.src === span.dataset.song) {
        currentAudio.pause();
        currentAudio = null;
        return;
      }

      // Tambah highlight
      span.classList.add("active");

      // Buat audio baru
      if (currentAudio) currentAudio.pause();
      const audio = new Audio(span.dataset.song);
      audio.dataset.src = span.dataset.song;
      audio.play();
      currentAudio = audio;

      // Hilangkan highlight saat lagu selesai
      audio.addEventListener("ended", () => {
        span.classList.remove("active");
        currentAudio = null;
      });
    });
  });
});
