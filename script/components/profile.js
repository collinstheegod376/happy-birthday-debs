(function () {
  window.Components = window.Components || {};

  window.Components.profile = {
    render(container, section, config) {
      const div = document.createElement("div");
      div.className = "section section-profile";

      const mediaSrc = section.photo || config.photo || "";
      const isVideo = /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(mediaSrc);
      const mediaHtml = isVideo
        ? `<video src="${mediaSrc}" class="profile-picture" autoplay loop muted playsinline preload="auto"></video>`
        : `<img src="${mediaSrc}" alt="profile" class="profile-picture" />`;

      div.innerHTML = `
        <div class="profile-wrapper">
          ${mediaHtml}
        </div>
        <div class="wish">
          <h3 class="wish-hbd">${section.wishTitle || "Happy Birthday!"}</h3>
          <h5 class="wish-text">${section.wishText || ""}</h5>
        </div>
      `;
      // Ensure video is strictly muted
      const vid = div.querySelector("video");
      if (vid) {
        vid.muted = true;
        vid.volume = 0;
      }

      // Split wish title into spans for stagger animation
      const hbd = div.querySelector(".wish-hbd");
      hbd.innerHTML = hbd.textContent
        .split("")
        .map((ch) => `<span>${ch}</span>`)
        .join("");

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const vid = el.querySelector("video");
      const smile = el.querySelector(".wish-smile");

      // Media appears with gentle scale & ensures silent video is playing
      tl.from(el.querySelector(".profile-picture"), {
        duration: 0.8,
        scale: 0.5,
        opacity: 0,
        ease: "back.out(1.4)",
        onStart() {
          if (vid) {
            vid.muted = true;
            vid.volume = 0;
            vid.play().catch(() => {});
          }
        },
      }, "-=2")
      // Wish title letters stagger in
      .from(el.querySelectorAll(".wish-hbd span"), {
        duration: 0.5, opacity: 0, y: -30,
        ease: "back.out(1.7)", stagger: 0.06,
      })
      // Color each letter
      .to(el.querySelectorAll(".wish-hbd span"), {
        color: "var(--primary)", duration: 0.4,
        stagger: 0.04, ease: "none",
      }, "-=0.3")
      // Wish text fades in
      .from(el.querySelector(".wish-text"), {
        duration: 0.5, opacity: 0, y: 10,
      }, "-=0.2");

      // Rotate ":)" upward into an upright smiling face
      if (smile) {
        tl.to(smile, {
          duration: 0.7,
          rotation: 90,
          x: 4,
          y: -1,
          color: "var(--primary)",
          ease: "back.out(1.7)",
        }, "+=0.55");
      }
    },

    exit(tl, el) {
      tl.to(el, {
        duration: 0.6, opacity: 0, y: 20,
      });
    },
  };
})();
