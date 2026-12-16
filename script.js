(function () {
  const WHATSAPP_NUMBER = "5551996787710";

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = mainNav ? mainNav.querySelectorAll("a") : [];

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const roleButtons = document.querySelectorAll(".select-role-btn");
  const interestSelect = document.getElementById("interest-type");
  const contactSection = document.getElementById("contato");
  const nameInput = document.getElementById("full-name");

  roleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedRole = button.getAttribute("data-role");
      if (interestSelect && selectedRole) {
        interestSelect.value = selectedRole;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
      if (nameInput) {
        setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 400);
      }
    });
  });

  const form = document.getElementById("invictus-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const interest = document.getElementById("interest-type").value.trim();
      const name = document.getElementById("full-name").value.trim();
      const city = document.getElementById("city").value.trim();
      const message = document.getElementById("message").value.trim();

      const lines = [
        "Olá! Vim pelo site do *Projeto Invictus*.",
        "",
        "*Interesse:* " + interest,
        "*Nome:* " + name,
        "*Cidade/UF:* " + city
      ];

      if (message) {
        lines.push("*Mensagem:* " + message);
      }

      const encodedText = encodeURIComponent(lines.join("\n"));
      const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodedText;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Reels video player: single active playback + native controls on play
  const reelCards = document.querySelectorAll(".reel-card");
  reelCards.forEach(function (card) {
    const video = card.querySelector(".reel-video");
    const playBtn = card.querySelector(".reel-play-btn");
    if (!video || !playBtn) return;

    playBtn.addEventListener("click", function () {
      reelCards.forEach(function (otherCard) {
        if (otherCard !== card) {
          const otherVideo = otherCard.querySelector(".reel-video");
          if (otherVideo && !otherVideo.paused) {
            otherVideo.pause();
          }
        }
      });

      video.controls = true;
      video.play();
    });

    video.addEventListener("play", function () {
      card.classList.add("is-playing");
      video.controls = true;
    });

    video.addEventListener("pause", function () {
      card.classList.remove("is-playing");
    });

    video.addEventListener("ended", function () {
      card.classList.remove("is-playing");
      video.controls = false;
    });
  });
})();
