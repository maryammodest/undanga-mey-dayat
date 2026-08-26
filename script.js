document.addEventListener("DOMContentLoaded", () => {
  // 1. Tangkap Nama Tamu dari URL (?to=NamaTamu)
  const urlParams = new URLSearchParams(window.location.search);
  const guest = urlParams.get("to");
  if (guest) {
    const guestElem = document.getElementById("guestName");
    if (guestElem) guestElem.innerText = guest;
  }

  // 2. Element Selector
  const openBtn = document.getElementById("openInvitation");
  const openingScreen = document.getElementById("opening");
  const mainContent = document.getElementById("main");
  const music = document.getElementById("music");
  const musicBtn = document.getElementById("musicBtn");
  let isPlaying = false;

  // 3. Action Tombol Buka Undangan
  if (openBtn) {
    openBtn.addEventListener("click", () => {
      // Hilangkan layar cover depan
      openingScreen.style.opacity = "0";
      openingScreen.style.transition = "opacity 0.8s ease";

      setTimeout(() => {
        openingScreen.style.display = "none";
        mainContent.classList.remove("hidden");
        
        // Putar Musik
        if (music) {
          music.play().then(() => {
            isPlaying = true;
          }).catch(err => console.log("Autoplay ditahan browser:", err));
        }
      }, 800);
    });
  }

  // 4. Play/Pause Musik Melayang
  if (musicBtn && music) {
    musicBtn.addEventListener("click", () => {
      if (isPlaying) {
        music.pause();
        musicBtn.innerText = "🔇";
      } else {
        music.play();
        musicBtn.innerText = "♫";
      }
      isPlaying = !isPlaying;
    });
  }

  // 5. Salin Rekening
  const copyBtn = document.getElementById("copy");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const accountNum = document.getElementById("account").innerText;
      navigator.clipboard.writeText(accountNum).then(() => {
        document.getElementById("copied").innerText = " Nominal/No. Rekening berhasil disalin!";
        setTimeout(() => {
          document.getElementById("copied").innerText = "";
        }, 3000);
      });
    });
  }
});