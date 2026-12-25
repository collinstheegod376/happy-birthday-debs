(function () {
  window.Components = window.Components || {};

  window.Components.chapter = {
    render(container, section, config) {
      const div = document.createElement("div");
      div.className = "section section-chapter";

      const step = section.step || 1;
      const total = section.total || 3;
      const from = section.from != null ? section.from : 0;
      const to = section.to != null ? section.to : 100;
      const text = section.text || `for ${config.name}...`;
      const highlight = section.highlight || "";
      const holdDuration = section.holdDuration != null ? section.holdDuration : 1.45;

      const stepLabel = `${String(step).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

      const wordsHtml = text
        .split(" ")
        .map((w) => {
          const isHighlight = highlight && w === highlight;
          return `<span class="chapter-word${isHighlight ? " highlight" : ""}">${w}</span>`;
        })
        .join("");

      const dotsHtml = Array.from({ length: total }, (_, i) => {
        const cls = i + 1 < step ? "done" : i + 1 === step ? "active" : "";
        return `<span class="chapter-dot ${cls}"></span>`;
      }).join("");

      div.innerHTML = `
        <div class="chapter-inner">
          <div class="chapter-eyebrow">
            <span class="chapter-eyebrow-line"></span>
            <span>${stepLabel}</span>
            <span class="chapter-eyebrow-line"></span>
          </div>

          <p class="chapter-text">${wordsHtml}</p>

          <div class="chapter-progress-wrap">
            <div class="chapter-track">
              <div class="chapter-fill">
                <span class="chapter-spark"></span>
              </div>
            </div>
            <div class="chapter-meta">
              <div class="chapter-dots">${dotsHtml}</div>
              <span class="chapter-percent">${from}%</span>
            </div>
          </div>
        </div>
      `;

      div.dataset.from = String(from);
      div.dataset.to = String(to);
      div.dataset.hold = String(holdDuration);

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const inner = el.querySelector(".chapter-inner");
      const eyebrow = el.querySelector(".chapter-eyebrow");
      const words = el.querySelectorAll(".chapter-word");
      const progressWrap = el.querySelector(".chapter-progress-wrap");
      const fill = el.querySelector(".chapter-fill");
      const percentEl = el.querySelector(".chapter-percent");

      const from = parseFloat(el.dataset.from) || 0;
      const to = parseFloat(el.dataset.to) || 100;
      const hold = parseFloat(el.dataset.hold) || 1.45;
      const counter = { val: from };

      // Keep hidden until its turn in the timeline
      gsap.set(el, { opacity: 0, visibility: "hidden" });

      tl.call(() => {
        counter.val = from;
        percentEl.textContent = `${Math.round(from)}%`;
      })
      .set(el, { visibility: "visible", opacity: 1 })
      .set(inner, { opacity: 1, y: 0, filter: "blur(0px)" })
      .set(fill, { width: `${from}%` })

      // 1. Subtle eyebrow entrance with letter-spacing settle
      .fromTo(
        eyebrow,
        { opacity: 0, y: 8, letterSpacing: "0.38em" },
        { opacity: 0.52, y: 0, letterSpacing: "0.26em", duration: 0.65, ease: "power3.out" }
      )
      // 2. Kinetic word-by-word blur-lift reveal
      .fromTo(
        words,
        { opacity: 0, y: 16, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.075,
          ease: "power3.out",
        },
        "-=0.35"
      )
      // 3. Progress hairline glides smoothly from previous % → new %
      .fromTo(
        progressWrap,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        "-=0.4"
      )
      .to(
        fill,
        { width: `${to}%`, duration: 1.05, ease: "power2.inOut" },
        "-=0.2"
      )
      .to(
        counter,
        {
          val: to,
          duration: 1.05,
          ease: "power2.inOut",
          onUpdate() {
            percentEl.textContent = `${Math.round(counter.val)}%`;
          },
        },
        "<"
      )
      // 4. Cinematic hold, then soft upward blur dissolve
      .to(
        inner,
        {
          opacity: 0,
          y: -14,
          filter: "blur(6px)",
          duration: 0.6,
          ease: "power2.in",
        },
        `+=${hold}`
      )
      .set(el, { visibility: "hidden", opacity: 0 });
    },
  };
})();
