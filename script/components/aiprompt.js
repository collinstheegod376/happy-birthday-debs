(function () {
  window.Components = window.Components || {};

  window.Components.aiprompt = {
    render(container, section, config) {
      const div = document.createElement("div");
      div.className = "section section-aiprompt";

      const badge = section.badge || "BirthdayGPT";
      const modelTag = section.modelTag || "model: best-year-vNext";
      const promptText = section.prompt || `Write a birthday note for ${config.name}`;
      const paragraphs = section.paragraphs || [section.message || `Happy birthday, ${config.name}!`];
      const footerLeft = section.footerLeft || "✓ 0 bugs · 100% heartfelt";
      const footerRight = section.footerRight || "tokens/s: ∞";

      div.innerHTML = `
        <div class="ai-card">
          <div class="ai-header">
            <div class="ai-badge">
              <span class="ai-sparkle">✦</span>
              <span>${badge}</span>
            </div>
            <span class="ai-model-tag">${modelTag}</span>
          </div>

          <div class="ai-prompt-bar">
            <div class="ai-prompt-text"></div>
            <div class="ai-send-btn">↑</div>
          </div>

          <div class="ai-response-wrap">
            <div class="ai-thinking">
              <span>${section.thinkingText || "Generating wish"}</span>
              <span class="ai-dots"><i></i><i></i><i></i></span>
            </div>
            <div class="ai-response"></div>
            <div class="ai-footer">
              <span>${footerLeft}</span>
              <span>${footerRight}</span>
            </div>
          </div>
        </div>
      `;

      // Split prompt into character spans + blinking cursor
      const promptEl = div.querySelector(".ai-prompt-text");
      promptEl.innerHTML =
        promptText
          .split("")
          .map((ch) => `<span class="ai-char">${ch}</span>`)
          .join("") + `<span class="ai-prompt-cursor"></span>`;

      // Split response paragraphs into word tokens + streaming caret
      const responseEl = div.querySelector(".ai-response");
      responseEl.innerHTML =
        paragraphs
          .map((para) => {
            const words = para
              .split(" ")
              .map((w, wi, arr) => `<span class="ai-token">${w}${wi < arr.length - 1 ? " " : ""}</span>`)
              .join("");
            return `<p class="ai-para">${words}</p>`;
          })
          .join("") + `<span class="ai-stream-caret"></span>`;

      // Store optional timing overrides on element dataset
      div.dataset.hold = section.holdDuration != null ? String(section.holdDuration) : "8";
      div.dataset.tokenSpeed = section.tokenSpeed != null ? String(section.tokenSpeed) : "0.055";

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const card = el.querySelector(".ai-card");
      const sendBtn = el.querySelector(".ai-send-btn");
      const chars = el.querySelectorAll(".ai-char");
      const promptCursor = el.querySelector(".ai-prompt-cursor");
      const responseWrap = el.querySelector(".ai-response-wrap");
      const thinking = el.querySelector(".ai-thinking");
      const paras = el.querySelectorAll(".ai-para");
      const tokens = el.querySelectorAll(".ai-token");
      const streamCaret = el.querySelector(".ai-stream-caret");
      const footer = el.querySelector(".ai-footer");

      const holdDuration = parseFloat(el.dataset.hold) || 8;
      const tokenSpeed = parseFloat(el.dataset.tokenSpeed) || 0.055;

      // Reset paragraph visibility on replay
      tl.call(() => {
        paras.forEach((p) => p.classList.remove("visible"));
      })
      // 1. Card entrance (chatbox-style spring pop)
      .from(card, {
        duration: 0.7,
        scale: 0.25,
        opacity: 0,
        y: 35,
        ease: "back.out(1.3)",
      })
      .from(sendBtn, {
        duration: 0.3,
        scale: 0,
        opacity: 0,
        ease: "back.out(1.7)",
      }, "-=0.2")

      // 2. Type prompt char-by-char
      .to(chars, {
        display: "inline",
        duration: 0.01,
        stagger: 0.045,
      })

      // 3. Fake click on Send button
      .to(sendBtn, {
        duration: 0.12,
        scale: 0.82,
        backgroundColor: "var(--primary)",
      }, "+=0.35")
      .to(sendBtn, {
        duration: 0.18,
        scale: 1,
      })
      .set(promptCursor, { display: "none" })

      // 4. Reveal response area with thinking indicator
      .to(responseWrap, {
        duration: 0.35,
        opacity: 1,
      })
      .to(thinking, {
        duration: 0.25,
        opacity: 0,
        height: 0,
        marginBottom: 0,
        overflow: "hidden",
      }, "+=0.95")

      // 5. Stream response tokens with glowing caret following the live word
      .set(streamCaret, { opacity: 1 })
      .to(tokens, {
        display: "inline",
        opacity: 1,
        duration: 0.1,
        stagger: {
          each: tokenSpeed,
          onStart() {
            const tok = this.targets()[0];
            const para = tok.parentElement;
            if (para && !para.classList.contains("visible")) {
              para.classList.add("visible");
            }
            tok.after(streamCaret);
          },
        },
        ease: "power1.out",
      })
      .to(streamCaret, {
        opacity: 0,
        duration: 0.3,
      }, "+=0.25")

      // 6. Footer badge fade in
      .to(footer, {
        opacity: 0.55,
        duration: 0.4,
      }, "-=0.1")

      // 7. Hold to read, then chatbox-style exit upward
      .to(card, {
        duration: 0.55,
        scale: 0.25,
        opacity: 0,
        y: -150,
        ease: "power2.in",
      }, `+=${holdDuration}`);
    },
  };
})();
