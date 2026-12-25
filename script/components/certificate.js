(function () {
  window.Components = window.Components || {};

  function ensureSvgDefs() {
    if (document.getElementById("cert-svg-defs")) return;
    const ns = "http://www.w3.org/2000/svg";
    const wrap = document.createElement("div");
    wrap.id = "cert-svg-defs";
    wrap.innerHTML = `
      <svg class="cert-svg-defs" aria-hidden="true">
        <defs>
          <filter id="cert-paper-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="5" seed="11" result="noise" />
            <feDiffuseLighting in="noise" lighting-color="#f5e6c8" surfaceScale="1.65" result="lit">
              <feDistantLight azimuth="45" elevation="58" />
            </feDiffuseLighting>
            <feColorMatrix type="saturate" values="0.25" />
          </filter>

          <filter id="cert-rough-edge" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="4" result="turb" />
            <feDisplacementMap in="SourceGraphic" in2="turb" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          <filter id="cert-wax-3d" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="5" specularConstant="0.95" specularExponent="28" lighting-color="#ffd9dc" result="specOut">
              <fePointLight x="55" y="42" z="95" />
            </feSpecularLighting>
            <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specMasked" />
            <feComposite in="SourceGraphic" in2="specMasked" operator="arithmetic" k1="0" k2="1" k3="0.72" k4="0" />
          </filter>

          <filter id="cert-wax-emboss" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0.9" dy="1.4" stdDeviation="0.8" flood-color="#2a0104" flood-opacity="0.85" />
            <feDropShadow dx="-0.7" dy="-0.8" stdDeviation="0.5" flood-color="#ff9aa2" flood-opacity="0.42" />
          </filter>

          <linearGradient id="certEnvLeftGrad" x1="0%" y1="0%" x2="100%" y2="80%">
            <stop offset="0%" stop-color="#c3a47c" />
            <stop offset="35%" stop-color="#dfd0b6" />
            <stop offset="85%" stop-color="#d4bfa0" />
            <stop offset="100%" stop-color="#b5946b" />
          </linearGradient>

          <linearGradient id="certEnvRightGrad" x1="100%" y1="0%" x2="0%" y2="80%">
            <stop offset="0%" stop-color="#b69469" />
            <stop offset="32%" stop-color="#dccbb0" />
            <stop offset="85%" stop-color="#d1bc9c" />
            <stop offset="100%" stop-color="#ad8c63" />
          </linearGradient>

          <linearGradient id="certEnvBottomGrad" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stop-color="#b39066" />
            <stop offset="22%" stop-color="#d9c7aa" />
            <stop offset="78%" stop-color="#e4d6be" />
            <stop offset="100%" stop-color="#cbb493" />
          </linearGradient>

          <linearGradient id="certEnvFlapFrontGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#be9c72" />
            <stop offset="24%" stop-color="#dfd0b7" />
            <stop offset="78%" stop-color="#e7dac4" />
            <stop offset="100%" stop-color="#cfb896" />
          </linearGradient>

          <linearGradient id="certEnvFlapBackGrad" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stop-color="#9e7f58" />
            <stop offset="50%" stop-color="#c6b08e" />
            <stop offset="100%" stop-color="#b39873" />
          </linearGradient>

          <radialGradient id="certWaxOuterGrad" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#b81d28" />
            <stop offset="38%" stop-color="#8b0a14" />
            <stop offset="76%" stop-color="#5e040b" />
            <stop offset="100%" stop-color="#380105" />
          </radialGradient>

          <radialGradient id="certWaxWellGrad" cx="62%" cy="65%" r="65%">
            <stop offset="0%" stop-color="#9c111c" />
            <stop offset="55%" stop-color="#6c060e" />
            <stop offset="100%" stop-color="#3d0206" />
          </radialGradient>

          <linearGradient id="certWaxRimHighlight" x1="18%" y1="12%" x2="82%" y2="88%">
            <stop offset="0%" stop-color="#ff8a93" stop-opacity="0.72" />
            <stop offset="38%" stop-color="#b91c26" stop-opacity="0.15" />
            <stop offset="70%" stop-color="#2b0104" stop-opacity="0.65" />
            <stop offset="100%" stop-color="#ff6b78" stop-opacity="0.3" />
          </linearGradient>
        </defs>
      </svg>
    `;
    document.body.prepend(wrap);
  }

  window.Components.certificate = {
    render(container, section, config) {
      ensureSvgDefs();

      const div = document.createElement("div");
      div.className = "section section-certificate";

      const monogram = (section.monogram || (config.name ? config.name[0] : "D")).toUpperCase();
      const kicker = section.kicker || "★ Office of Very Important Birthdays ★";
      const heading = section.heading || "Certificate of Awesomeness";
      const salutation = section.salutation || `Dearest ${config.name},`;
      const body = section.body || `Happy birthday, ${config.name}!`;
      const sigTitle = section.signatureTitle || "Chief Birthday Officer";
      const stampTop = section.stampTop || "ROYAL SEAL";
      const stampMain = section.stampMain || "APPROVED";
      const stampBottom = section.stampBottom || "FOREVER";
      const hintText = section.hintText || "Click the crimson wax seal to break & open";
      const continueText = section.continueText || "Continue →";

      div.innerHTML = `
        <div class="cert-stage">
          <div class="cert-envelope-rig">
            <div class="cert-env-shadow"></div>
            <div class="cert-env-back"></div>

            <div class="cert-parchment-carrier">
              <div class="cert-parchment-shadow-wrap">
                <div class="cert-parchment-sheet">
                  <svg class="cert-parchment-grain" aria-hidden="true">
                    <rect width="100%" height="100%" filter="url(#cert-paper-grain)" />
                  </svg>
                  <div class="cert-parchment-burn-ring"></div>

                  <div class="cert-parchment-content">
                    <p class="cert-parchment-kicker">${kicker}</p>
                    <h2 class="cert-parchment-heading">${heading}</h2>
                    <div class="cert-parchment-rule"></div>

                    <p class="cert-parchment-salutation">${salutation}</p>
                    <p class="cert-parchment-body">${body}</p>

                    <div class="cert-parchment-footer">
                      <div class="cert-parchment-sig-wrap">
                        <svg class="cert-parchment-sig-svg" viewBox="0 0 220 56">
                          <path
                            class="cert-parchment-sig-path"
                            d="M 10 40 C 22 8, 38 8, 34 38 C 31 50, 52 16, 66 24 C 78 30, 62 44, 82 34 C 98 26, 108 14, 118 32 C 126 46, 140 18, 154 30 C 166 40, 184 20, 206 26 M 34 46 Q 112 38 198 44"
                          />
                        </svg>
                        <span class="cert-parchment-sig-title">${sigTitle}</span>
                      </div>

                      <div class="cert-parchment-stamp">
                        <span>${stampTop}</span>
                        <strong>${stampMain}</strong>
                        <span>${stampBottom}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="cert-env-pocket">
              <svg class="cert-env-pocket-svg" viewBox="0 0 500 342" preserveAspectRatio="none">
                <path d="M 0,0 L 258,176 L 0,342 Z" fill="url(#certEnvLeftGrad)" filter="url(#cert-rough-edge)" />
                <path d="M 0,0 L 258,176 L 0,342" fill="none" stroke="rgba(78, 50, 22, 0.35)" stroke-width="1.5" />
                <path d="M 500,0 L 242,176 L 500,342 Z" fill="url(#certEnvRightGrad)" filter="url(#cert-rough-edge)" />
                <path d="M 500,0 L 242,176 L 500,342" fill="none" stroke="rgba(72, 45, 18, 0.38)" stroke-width="1.5" />
                <path d="M 0,342 L 222,162 Q 250,144 278,162 L 500,342 Z" fill="rgba(42, 24, 8, 0.22)" transform="translate(0, -4)" />
                <path d="M 0,342 L 224,166 Q 250,148 276,166 L 500,342 Z" fill="url(#certEnvBottomGrad)" filter="url(#cert-rough-edge)" />
                <path d="M 0,342 L 224,166 Q 250,148 276,166 L 500,342" fill="none" stroke="rgba(255, 248, 234, 0.45)" stroke-width="1.2" />
                <rect x="0" y="0" width="500" height="342" filter="url(#cert-paper-grain)" opacity="0.24" style="mix-blend-mode: multiply;" />
                <rect x="0" y="0" width="500" height="342" rx="6" fill="none" stroke="rgba(68, 41, 15, 0.55)" stroke-width="8" filter="url(#cert-rough-edge)" />
              </svg>
            </div>

            <div class="cert-env-flap-hinge">
              <div class="cert-env-flap-face cert-env-flap-front">
                <svg class="cert-env-flap-svg" viewBox="0 0 500 205" preserveAspectRatio="none">
                  <defs>
                    <clipPath id="certFlapFrontClip">
                      <path d="M 0,0 L 500,0 L 282,184 Q 250,206 218,184 Z" />
                    </clipPath>
                  </defs>
                  <path d="M 0,0 L 500,0 L 282,184 Q 250,206 218,184 Z" fill="url(#certEnvFlapFrontGrad)" filter="url(#cert-rough-edge)" />
                  <rect x="0" y="0" width="500" height="205" clip-path="url(#certFlapFrontClip)" filter="url(#cert-paper-grain)" opacity="0.24" style="mix-blend-mode: multiply;" />
                  <path d="M 2,1 L 498,1 L 282,184 Q 250,206 218,184 Z" fill="none" stroke="rgba(74, 45, 18, 0.48)" stroke-width="3" />
                </svg>
              </div>
              <div class="cert-env-flap-face cert-env-flap-back">
                <svg class="cert-env-flap-svg" viewBox="0 0 500 205" preserveAspectRatio="none">
                  <path d="M 0,205 L 500,205 L 282,21 Q 250,-1 218,21 Z" fill="url(#certEnvFlapBackGrad)" filter="url(#cert-rough-edge)" />
                </svg>
              </div>
            </div>

            <div class="cert-wax-seal-anchor">
              <button class="cert-wax-seal-btn" type="button" aria-label="Break wax seal to open envelope">
                <svg class="cert-wax-seal-svg" viewBox="0 0 160 160">
                  <g filter="url(#cert-wax-3d)">
                    <path d="M 80,10 C 97,9 114,15 127,26 C 141,38 151,55 150,75 C 149,93 145,112 132,126 C 118,141 100,150 79,149 C 59,148 41,143 27,128 C 14,114 9,95 11,75 C 13,56 20,38 35,25 C 49,13 64,11 80,10 Z" fill="url(#certWaxOuterGrad)" />
                    <path d="M 80,25 C 111,24 134,48 134,79 C 134,111 110,134 79,134 C 49,134 25,110 26,79 C 27,48 50,26 80,25 Z" fill="none" stroke="url(#certWaxRimHighlight)" stroke-width="7.5" />
                    <ellipse cx="80" cy="80" rx="46" ry="47" fill="url(#certWaxWellGrad)" stroke="#3b0206" stroke-width="1.8" />
                  </g>
                  <path d="M 34,48 C 46,28 72,20 96,24" fill="none" stroke="rgba(255, 220, 224, 0.48)" stroke-width="3.2" stroke-linecap="round" />
                  <path d="M 44,60 C 53,44 70,37 88,39" fill="none" stroke="rgba(255, 210, 215, 0.35)" stroke-width="2.2" stroke-linecap="round" />
                  <g filter="url(#cert-wax-emboss)" fill="#8e0e18" stroke="#a51824" stroke-width="0.6">
                    <ellipse cx="80" cy="80" rx="37" ry="38" fill="none" stroke="#9e1622" stroke-width="1.6" stroke-dasharray="3 3" />
                    <path d="M 67,56 L 72,48 L 80,54 L 88,48 L 93,56 Z" fill="#9b1420" />
                    <text x="80" y="96" text-anchor="middle" font-family="Cinzel, serif" font-weight="800" font-size="40" fill="#99131f">${monogram}</text>
                    <path d="M 54,88 Q 52,72 62,62" fill="none" stroke="#9b1420" stroke-width="2" stroke-linecap="round" />
                    <path d="M 106,88 Q 108,72 98,62" fill="none" stroke="#9b1420" stroke-width="2" stroke-linecap="round" />
                  </g>
                  <path class="cert-wax-crack" d="M 42,28 L 68,62 L 60,76 L 88,98 L 116,132 M 68,62 L 106,52" />
                </svg>
              </button>
            </div>
          </div>

          <div class="cert-seal-hint">
            <span class="cert-seal-hint-dot"></span>
            <span>${hintText}</span>
          </div>

          <button class="cert-continue-btn" type="button">${continueText}</button>
        </div>
      `;

      container.appendChild(div);
      return div;
    },

    animate(tl, el) {
      const stage = el.querySelector(".cert-stage");
      const rig = el.querySelector(".cert-envelope-rig");
      const envBack = el.querySelector(".cert-env-back");
      const envPocket = el.querySelector(".cert-env-pocket");
      const envFlap = el.querySelector(".cert-env-flap-hinge");
      const envShadow = el.querySelector(".cert-env-shadow");
      const waxSealBtn = el.querySelector(".cert-wax-seal-btn");
      const waxCrack = el.querySelector(".cert-wax-crack");
      const sealHint = el.querySelector(".cert-seal-hint");
      const parchment = el.querySelector(".cert-parchment-carrier");
      const sigPath = el.querySelector(".cert-parchment-sig-path");
      const stamp = el.querySelector(".cert-parchment-stamp");
      const continueBtn = el.querySelector(".cert-continue-btn");

      const sigLen = sigPath.getTotalLength();
      let isOpened = false;
      let isActive = false;
      let openTl = null;

      // Subtle 3D tilt ONLY while sealed & active
      stage.addEventListener("mousemove", (e) => {
        if (!isActive || isOpened) return;
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(rig, {
          duration: 0.45,
          rotationY: nx * 16,
          rotationX: -ny * 14,
          rotationZ: -4 + nx * 2,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      stage.addEventListener("mouseleave", () => {
        if (!isActive || isOpened) return;
        gsap.to(rig, {
          duration: 0.6,
          rotationY: 0,
          rotationX: 0,
          rotationZ: -4,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      function resetState() {
        if (openTl) openTl.kill();
        isOpened = false;
        isActive = false;
        el.style.pointerEvents = "none";
        waxSealBtn.style.pointerEvents = "auto";
        continueBtn.style.pointerEvents = "none";
        sealHint.classList.remove("hidden");
        envFlap.style.zIndex = "5";
        parchment.style.zIndex = "2";

        gsap.set([el, rig, envBack, envPocket, envFlap, envShadow, waxSealBtn, waxCrack, sealHint, parchment, stamp, continueBtn], {
          clearProps: "transform,opacity,visibility",
        });
        gsap.set(el, { opacity: 0, visibility: "hidden" });
        gsap.set(rig, { rotationZ: -4, rotationX: 0, rotationY: 0, y: 0, scale: 1 });
        gsap.set(parchment, { xPercent: -50, yPercent: -44, y: 0, z: 0, scale: 0.76, rotationZ: 0 });
        gsap.set(sigPath, { strokeDasharray: sigLen, strokeDashoffset: sigLen });
        gsap.set(stamp, { opacity: 0, scale: 2.2, rotation: -28 });
        gsap.set(waxCrack, { opacity: 0 });
        gsap.set(continueBtn, { opacity: 0, y: 12 });
      }

      // Click wax seal → crack, unfold 3D flap, slide out burnt brown parchment
      waxSealBtn.addEventListener("click", () => {
        if (!isActive || isOpened) return;
        isOpened = true;
        waxSealBtn.style.pointerEvents = "none";
        sealHint.classList.add("hidden");

        openTl = gsap.timeline();
        openTl
          .to(rig, { duration: 0.35, rotationZ: 0, rotationX: 0, rotationY: 0, ease: "power2.out" }, 0)
          .to(waxSealBtn, { duration: 0.12, scale: 0.92, ease: "power2.in" }, 0.05)
          .to(waxCrack, { duration: 0.08, opacity: 0.9 })
          .to(rig, { duration: 0.045, x: 3, yoyo: true, repeat: 3 })
          .to(waxSealBtn, {
            duration: 0.42, y: 75, x: 18, rotation: 28, scale: 0.7, opacity: 0, ease: "back.in(1.4)",
          }, "+=0.06")
          .to(envFlap, {
            duration: 0.78,
            rotationX: 180,
            ease: "power2.inOut",
            onUpdate() {
              if (gsap.getProperty(envFlap, "rotationX") > 92) {
                envFlap.style.zIndex = "1";
              }
            },
          }, "-=0.22")
          .to(parchment, {
            duration: 0.85, y: -255, scale: 0.86, rotationZ: 1.5, ease: "power2.out",
          }, "-=0.25")
          .call(() => {
            parchment.style.zIndex = "12";
          })
          .to(parchment, {
            duration: 0.85, y: -22, z: 36, scale: 1.0, rotationZ: 0, ease: "power3.inOut",
          })
          .to([envBack, envPocket, envFlap, envShadow], {
            duration: 0.85, y: 220, z: -40, scale: 0.86, opacity: 0, ease: "power3.inOut",
          }, "<")
          .to(sigPath, {
            strokeDashoffset: 0, duration: 1.15, ease: "power2.inOut",
          }, "-=0.15")
          .to(stamp, {
            opacity: 0.88, scale: 1, rotation: -14, duration: 0.28, ease: "back.out(1.8)",
          }, "-=0.15")
          .to(continueBtn, {
            opacity: 1, y: 0, duration: 0.45, ease: "power2.out",
            onStart() {
              continueBtn.style.pointerEvents = "auto";
            },
          }, "+=0.25");
      });

      // Click Continue → smoothly exit parchment & resume main GSAP timeline
      continueBtn.addEventListener("click", () => {
        if (!isActive || !isOpened) return;
        isActive = false;
        continueBtn.style.pointerEvents = "none";
        el.style.pointerEvents = "none";

        gsap.timeline({
          onComplete() {
            gsap.set(el, { visibility: "hidden" });
            tl.resume();
          },
        })
          .to(continueBtn, { duration: 0.25, opacity: 0, y: 10 })
          .to(parchment, {
            duration: 0.55, scale: 0.25, opacity: 0, y: -150, ease: "power2.in",
          }, "-=0.15")
          .to(el, { duration: 0.2, opacity: 0 }, "-=0.15");
      });

      // Initialize hidden state immediately
      resetState();

      // Master timeline entrance → pause and wait for Debs to break the wax seal & read
      tl.call(() => {
        resetState();
        isActive = true;
        el.style.pointerEvents = "auto";
        gsap.set(el, { visibility: "visible", opacity: 1 });
      })
      .from(rig, {
        duration: 0.85,
        y: 60,
        scale: 0.82,
        rotationZ: -10,
        opacity: 0,
        ease: "back.out(1.25)",
      })
      .from(sealHint, {
        duration: 0.4,
        opacity: 0,
        y: 10,
      }, "-=0.25")
      .addPause();
    },
  };
})();
