/* ==========================================================================
   AARAV PATEL — PORTFOLIO INTERACTIONS & MOTION ENGINE
   ========================================================================== */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     1. PRELOADER CURTAIN
     ------------------------------------------------------------------------ */
  const loader = document.getElementById("loader");
  const loaderPills = document.getElementById("loaderPills");
  const loaderPct = document.getElementById("loaderPct");
  const loaderBar = document.getElementById("loaderBar");

  if (loader && loaderPills) {
    loaderPills.innerHTML = DATA.preloaderPills
      .map(
        (p) =>
          `<div class="ld__pill" style="--p-bg:${p.bg};--p-fg:${p.fg}">${p.label}</div>`
      )
      .join("");

    const pillEls = Array.from(loaderPills.querySelectorAll(".ld__pill"));
    let dismissed = false;
    let shownCount = -1;
    const DURATION = 950;
    const t0 = performance.now();

    const finishLoader = () => {
      if (dismissed) return;
      dismissed = true;
      loader.classList.add("out");
      setTimeout(() => {
        loader.style.display = "none";
      }, 850);
    };

    loader.addEventListener("click", finishLoader);

    const step = (now) => {
      if (dismissed) return;
      const raw = Math.min(1, (now - t0) / DURATION);
      const eased = 1 - Math.pow(1 - raw, 3);
      const pct = Math.round(eased * 100);

      if (loaderPct) loaderPct.textContent = String(pct).padStart(2, "0");
      if (loaderBar) loaderBar.style.setProperty("--p", eased.toFixed(3));

      const threshold = Math.floor(eased * pillEls.length);
      if (threshold > shownCount) {
        for (let i = Math.max(0, shownCount + 1); i <= Math.min(pillEls.length - 1, threshold); i++) {
          pillEls[i].classList.add("in");
        }
        shownCount = threshold;
      }

      if (raw < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(finishLoader, 180);
      }
    };
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     1b. LENIS SMOOTH SCROLL (WITH GRACEFUL FALLBACK)
     ------------------------------------------------------------------------ */
  let lenis = null;
  if (window.Lenis && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lenis = new window.Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }
  window.__portfolioLenis = lenis;

  function scrollToTarget(elOrTop) {
    if (lenis) {
      lenis.scrollTo(elOrTop, { duration: 1.05 });
    } else if (typeof elOrTop === "number") {
      window.scrollTo({ top: elOrTop, behavior: "smooth" });
    } else if (elOrTop) {
      elOrTop.scrollIntoView({ behavior: "smooth" });
    }
  }

  /* ------------------------------------------------------------------------
     2. LIVE LOCAL CLOCK (IST - Gandhinagar)
     ------------------------------------------------------------------------ */
  const hdrTime = document.getElementById("hdrTime");
  const hdrDate = document.getElementById("hdrDate");
  const mobileTime = document.getElementById("mobileTime");
  const footerTime = document.getElementById("footerTime");

  function updateClock() {
    const now = new Date();
    const timeStr = now
      .toLocaleTimeString("en-IN", {
        timeZone: DATA.profile.timezone,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
      .replace(" ", "")
      .toLowerCase();

    const dateStr = now.toLocaleDateString("en-GB", {
      timeZone: DATA.profile.timezone,
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    if (hdrTime) hdrTime.textContent = timeStr;
    if (hdrDate) hdrDate.textContent = dateStr;
    if (mobileTime) mobileTime.textContent = timeStr.toUpperCase();
    if (footerTime) footerTime.textContent = timeStr;
  }
  updateClock();
  setInterval(updateClock, 15000);

  /* ------------------------------------------------------------------------
     3. PULL-CORD DARK MODE TOGGLE (VIEW TRANSITIONS API)
     ------------------------------------------------------------------------ */
  const pullCord = document.getElementById("pullCord");
  const MODE_KEY = "aarav-mode";

  function setMode(mode) {
    const isDark = mode === "dark";
    const apply = () => {
      if (isDark) {
        document.documentElement.setAttribute("data-mode", "dark");
      } else {
        document.documentElement.removeAttribute("data-mode");
      }
      if (pullCord) pullCord.setAttribute("aria-checked", String(isDark));
    };

    if (document.startViewTransition) {
      document.startViewTransition(apply);
    } else {
      apply();
    }
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {}
  }

  try {
    const saved = localStorage.getItem(MODE_KEY);
    if (saved === "dark") {
      document.documentElement.setAttribute("data-mode", "dark");
      if (pullCord) pullCord.setAttribute("aria-checked", "true");
    }
  } catch {}

  if (pullCord) {
    pullCord.addEventListener("click", () => {
      pullCord.classList.add("pulling");
      setTimeout(() => pullCord.classList.remove("pulling"), 280);
      const isDark = document.documentElement.getAttribute("data-mode") === "dark";
      setMode(isDark ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------------------------
     4. HEADER STICKY / HIDE-ON-SCROLL & BACK-TO-TOP FAB (rAF COALESCED)
     ------------------------------------------------------------------------ */
  const header = document.getElementById("header");
  const topFab = document.getElementById("topFab");
  let lastY = window.scrollY;
  let scrollQueued = false;

  if (topFab) {
    topFab.addEventListener("click", () => scrollToTarget(0));
  }

  /* ------------------------------------------------------------------------
     5. SPIRAL FLIP CALENDAR (HERO ROLES)
     ------------------------------------------------------------------------ */
  const cal = document.getElementById("cal");
  const calCard = document.getElementById("calCard");
  const calRole = document.getElementById("calRole");
  const calCount = document.getElementById("calCount");
  const roles = DATA.profile.roles;
  let roleIdx = 0;

  function showRole(idx) {
    roleIdx = (idx + roles.length) % roles.length;
    if (calCard) {
      calCard.classList.remove("flipping");
      void calCard.offsetWidth;
      calCard.classList.add("flipping");
    }
    if (calRole) calRole.textContent = roles[roleIdx];
    if (calCount) {
      calCount.textContent = `${String(roleIdx + 1).padStart(2, "0")} / ${String(roles.length).padStart(2, "0")}`;
    }
  }

  if (cal) {
    cal.addEventListener("click", () => showRole(roleIdx + 1));
    cal.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showRole(roleIdx + 1);
      }
    });
    setInterval(() => showRole(roleIdx + 1), 2800);
  }

  /* ------------------------------------------------------------------------
     6. DOORS GALLERY, FOCUS MODE, CUSTOM CURSOR & ROOM OVERLAY
     ------------------------------------------------------------------------ */
  const doorsSection = document.getElementById("works");
  const doorsGrid = document.getElementById("doorsGrid");
  const doorSummary = document.getElementById("doorSummary");
  const doorCursor = document.getElementById("doorCursor");
  const roomOverlay = document.getElementById("roomOverlay");
  const roomTitle = document.getElementById("roomTitle");
  const roomIntro = document.getElementById("roomIntro");
  const roomCards = document.getElementById("roomCards");
  const backToDoors = document.getElementById("backToDoors");

  if (doorsGrid) {
    doorsGrid.innerHTML = DATA.doors
      .map(
        (d, idx) => `
        <div class="door-slot" data-slot="${idx}">
          <button
            class="doorway"
            data-door="${d.id}"
            data-idx="${idx}"
            aria-label="Open the ${d.title} door"
          >
            <div class="doorway__frame">
              <div class="doorway__leaf">
                <div class="doorway__plaque">${d.plaque}</div>
                <div class="doorway__handle" aria-hidden="true">
                  <span class="doorway__lever"></span>
                  <span class="doorway__keyhole"></span>
                </div>
              </div>
            </div>
          </button>
        </div>
      `
      )
      .join("");

    const slots = Array.from(doorsGrid.querySelectorAll(".door-slot"));
    const doorways = Array.from(doorsGrid.querySelectorAll(".doorway"));

    function focusDoor(idx) {
      const door = DATA.doors[idx];
      if (!door || !doorsSection || !doorSummary) return;

      doorsSection.classList.add("focus");
      slots.forEach((s, i) => s.classList.toggle("is-active", i === idx));

      doorSummary.classList.remove("align-left", "align-right");
      doorSummary.classList.add(idx < 2 ? "align-right" : "align-left");
      doorSummary.innerHTML = `
        <h3 class="door-summary__title">${door.title}</h3>
        <div class="door-summary__tag">${door.tagline}</div>
        <ul class="door-summary__list">
          ${door.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      `;
      doorSummary.classList.add("active");
    }

    let curCursorX = -100, curCursorY = -100, targetCursorX = -100, targetCursorY = -100;
    let cursorVisible = false, cursorRaf = null;

    function tickCursor() {
      if (!cursorVisible || !doorCursor) { cursorRaf = null; return; }
      curCursorX += (targetCursorX - curCursorX) * 0.24;
      curCursorY += (targetCursorY - curCursorY) * 0.24;
      doorCursor.style.transform = `translate3d(${curCursorX.toFixed(1)}px, ${curCursorY.toFixed(1)}px, 0) translate(-50%, -50%)`;
      cursorRaf = requestAnimationFrame(tickCursor);
    }

    function clearFocus() {
      if (!doorsSection || !doorSummary) return;
      doorsSection.classList.remove("focus");
      slots.forEach((s) => s.classList.remove("is-active"));
      doorSummary.classList.remove("active");
      cursorVisible = false;
      if (doorCursor) doorCursor.classList.remove("visible");
    }

    doorways.forEach((btn, idx) => {
      btn.addEventListener("mouseenter", (e) => {
        focusDoor(idx);
        cursorVisible = true;
        targetCursorX = e.clientX;
        targetCursorY = e.clientY;
        if (curCursorX < 0) { curCursorX = e.clientX; curCursorY = e.clientY; }
        if (doorCursor) doorCursor.classList.add("visible");
        if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursor);
      });
      btn.addEventListener("focus", () => focusDoor(idx));
      btn.addEventListener("mouseleave", clearFocus);
      btn.addEventListener("blur", clearFocus);
      btn.addEventListener("mousemove", (e) => {
        targetCursorX = e.clientX;
        targetCursorY = e.clientY;
      });
      btn.addEventListener("click", () => openRoom(DATA.doors[idx].id));
    });
  }

  function renderProjectMockup(p) {
    const type = p.mockupType || "default";
    const visualMap = {
      railmind: `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#95e0b8;">
          <span>● CP-SAT SOLVER OPTIMAL</span><span>CORRIDOR AVAIL: 94.2%</span>
        </div>
        <div style="display:grid;gap:0.45rem;">
          <div style="height:10px;border-radius:5px;background:rgba(255,255,255,0.08);overflow:hidden;"><div style="width:78%;height:100%;background:#48bb78;"></div></div>
          <div style="height:10px;border-radius:5px;background:rgba(255,255,255,0.08);overflow:hidden;"><div style="width:62%;margin-left:18%;height:100%;background:#63b3ed;"></div></div>
          <div style="height:10px;border-radius:5px;background:rgba(255,255,255,0.08);overflow:hidden;"><div style="width:54%;margin-left:34%;height:100%;background:#f6ad55;"></div></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.75rem;opacity:0.75;">
          <span>TMS · SMMS · TDMS · COA</span><span>XGBoost + SHAP</span>
        </div>`,
      surveil: `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#fc8181;">
          <span>● RTSP CAM-04 LIVE</span><span>YOLOv9 + CCT OCR</span>
        </div>
        <div style="border:1.5px dashed rgba(99,179,237,0.65);border-radius:0.65rem;padding:1.1rem;text-align:center;background:rgba(99,179,237,0.08);">
          <div style="font-family:var(--font-mono);font-size:1.35rem;font-weight:700;letter-spacing:0.15em;color:#fbd38d;">GJ 18 AB 3420</div>
          <div style="font-size:0.7rem;opacity:0.72;margin-top:0.25rem;">CONFIDENCE 98.4% · TRACK ID #14</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.72rem;opacity:0.75;">
          <span>CLAHE + De-skew</span><span>SQLite Hotlist Ready</span>
        </div>`,
      cctv: `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#68d391;">
          <span>● YUNET + SFACE 128D</span><span>36/36 TESTS PASS</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
          <div style="padding:0.75rem;border-radius:0.6rem;background:rgba(104,211,145,0.1);border:1px solid rgba(104,211,145,0.35);">
            <div style="font-size:0.65rem;opacity:0.7;">CHECK-IN</div>
            <div style="font-weight:700;margin-top:0.2rem;">AUTHORIZED</div>
          </div>
          <div style="padding:0.75rem;border-radius:0.6rem;background:rgba(252,129,129,0.1);border:1px solid rgba(252,129,129,0.35);">
            <div style="font-size:0.65rem;opacity:0.7;">UNKNOWN ALERT</div>
            <div style="font-weight:700;margin-top:0.2rem;">SIREN + TTS</div>
          </div>
        </div>
        <div style="font-size:0.72rem;opacity:0.75;">FastAPI MJPEG Stream · WebSocket Telemetry</div>`,
      wifi: `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#76e4f7;">
          <span>● ESP32 CSI STREAM</span><span>X-RAY HEATMAP</span>
        </div>
        <div style="height:6.5rem;border-radius:0.65rem;background:radial-gradient(circle at 38% 55%, rgba(246,173,85,0.65), rgba(56,178,172,0.3) 45%, rgba(20,19,19,0.9) 80%);border:1px solid rgba(118,228,247,0.28);display:grid;place-items:center;">
          <span style="font-family:var(--font-mono);font-size:0.78rem;letter-spacing:0.12em;">SUBCARRIER MOTION DETECTED</span>
        </div>
        <div style="font-size:0.72rem;opacity:0.75;">Socket.IO + SerialPort · Real-Time People Counter</div>`,
    };

    const bodyContent =
      visualMap[type] ||
      `
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.68rem;color:#C4B0B0;">
          <span>● ${p.eyebrow}</span><span>PRODUCTION BUILD</span>
        </div>
        <div style="padding:1rem;border-radius:0.7rem;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);">
          <div style="font-size:1.15rem;font-weight:700;">${p.title}</div>
          <div style="font-size:0.82rem;opacity:0.72;margin-top:0.25rem;">${p.subtitle}</div>
        </div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
          ${p.tags.map((t) => `<span style="padding:0.25rem 0.6rem;border-radius:999px;background:rgba(255,255,255,0.08);font-size:0.7rem;">${t}</span>`).join("")}
        </div>
      `;

    return `
      <div class="proj-mockup">
        <div class="proj-mockup__bar">
          <span class="proj-mockup__dot"></span>
          <span class="proj-mockup__dot"></span>
          <span class="proj-mockup__dot"></span>
          <span style="margin-left:0.4rem;">${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.app</span>
        </div>
        <div class="proj-mockup__body">${bodyContent}</div>
      </div>
    `;
  }

  function openRoom(roomId) {
    const door = DATA.doors.find((d) => d.id === roomId);
    if (!door || !roomOverlay) return;

    if (roomTitle) roomTitle.textContent = door.title;
    if (roomIntro) roomIntro.textContent = door.intro;
    if (roomCards) {
      roomCards.innerHTML = door.projects
        .map(
          (p, pIdx) => `
          <article class="proj-card">
            <div>
              <div class="proj-card__eyebrow">${p.eyebrow}</div>
              <h2 class="proj-card__title">${p.title}</h2>
              <div class="proj-card__sub">${p.subtitle}</div>
              <p class="proj-card__desc">${p.description}</p>
              <div class="proj-card__tags">
                ${p.tags.map((t) => `<span class="proj-tag">${t}</span>`).join("")}
              </div>
              <div class="proj-card__meta">
                <button class="demo-btn" data-demo-idx="${pIdx}">Live Demo ▶</button>
                ${
                  p.linkUrl
                    ? `<a class="proj-card__link" href="${p.linkUrl}" target="_blank" rel="noopener">${p.linkText || "View project"} ↗</a>`
                    : `<span>${p.note || ""}</span>`
                }
                ${p.localPath ? `<span class="proj-card__path">${p.localPath}</span>` : ""}
              </div>
            </div>
            <div class="proj-card__media" data-demo-idx="${pIdx}" title="Click to launch Live Demo">${renderProjectMockup(p)}</div>
          </article>
        `
        )
        .join("");

      roomCards.querySelectorAll("[data-demo-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const p = door.projects[Number(el.getAttribute("data-demo-idx"))];
          if (window.openProjectDemo && p) window.openProjectDemo(p);
        });
      });
    }

    document.querySelectorAll(".nav__link[data-room]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-room") === roomId);
    });

    roomOverlay.scrollTop = 0;
    roomOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
  }

  function closeRoom() {
    if (!roomOverlay) return;
    roomOverlay.classList.remove("open");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    document.querySelectorAll(".nav__link[data-room]").forEach((el) => el.classList.remove("active"));
  }

  if (backToDoors) backToDoors.addEventListener("click", closeRoom);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && roomOverlay && roomOverlay.classList.contains("open")) {
      closeRoom();
    }
  });

  /* ------------------------------------------------------------------------
     7. MY STORY TIMELINE (SCROLL-DRIVEN TRACK & GLOW)
     ------------------------------------------------------------------------ */
  const storySection = document.getElementById("about");
  const timeline = document.getElementById("timeline");
  const timelineFill = document.getElementById("timelineFill");
  const storyYear = document.getElementById("storyYear");
  const storyRange = document.getElementById("storyRange");
  const storyStep = document.getElementById("storyStep");
  const storyBarFill = document.getElementById("storyBarFill");

  if (timeline) {
    const milestonesHtml = DATA.milestones
      .map(
        (m, idx) => `
        <article class="milestone ${m.current ? "is-current" : ""}" data-idx="${idx}">
          <span class="milestone__dot" aria-hidden="true"></span>
          <div class="milestone__range">${m.range}</div>
          <h3 class="milestone__title">${m.title}</h3>
          <div class="milestone__org">${m.org}</div>
          <ul class="milestone__pts">
            ${m.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
    timeline.insertAdjacentHTML("beforeend", milestonesHtml);

    const milestoneEls = Array.from(timeline.querySelectorAll(".milestone"));
    let activeStoryIdx = -1;

    function runScrollFrame() {
      scrollQueued = false;
      const y = window.scrollY;
      if (header) {
        header.classList.toggle("stuck", y > 40);
        header.classList.toggle("away", y > 280 && y > lastY + 6);
      }
      if (topFab) {
        topFab.classList.toggle("show", y > 520);
      }
      lastY = y;

      if (!storySection || !milestoneEls.length) return;
      const mid = window.innerHeight * 0.45;
      let activeIdx = 0;

      for (let i = 0; i < milestoneEls.length; i++) {
        if (milestoneEls[i].getBoundingClientRect().top <= mid) activeIdx = i;
      }

      if (activeIdx !== activeStoryIdx) {
        activeStoryIdx = activeIdx;
        const active = DATA.milestones[activeIdx];
        if (storyYear) storyYear.textContent = active.year;
        if (storyRange) storyRange.textContent = active.range;
        if (storyStep) {
          storyStep.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(DATA.milestones.length).padStart(2, "0")}`;
        }
        const p = (activeIdx + 1) / DATA.milestones.length;
        if (storyBarFill) storyBarFill.style.setProperty("--story-p", p.toFixed(2));
        storySection.setAttribute("data-glow", active.glow || "peach");
      }

      const tRect = timeline.getBoundingClientRect();
      const progress = Math.max(0.05, Math.min(1, (mid - tRect.top) / Math.max(1, tRect.height)));
      if (timelineFill) timelineFill.style.setProperty("--track-fill", progress.toFixed(3));
    }

    const onScroll = () => {
      if (!scrollQueued) {
        scrollQueued = true;
        requestAnimationFrame(runScrollFrame);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    runScrollFrame();
  }

  /* ------------------------------------------------------------------------
     8. NAVIGATION & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.add("open");
      menuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    });
  }
  if (mobileMenuClose) mobileMenuClose.addEventListener("click", closeMobileMenu);

  document.querySelectorAll("[data-room]").forEach((el) => {
    el.addEventListener("click", () => {
      closeMobileMenu();
      openRoom(el.getAttribute("data-room"));
    });
  });

  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => {
      closeMobileMenu();
      closeRoom();
      const targetId = el.getAttribute("data-nav");
      if (targetId === "home") return scrollToTarget(0);
      const target = document.getElementById(targetId);
      if (target) scrollToTarget(target);
    });
  });

  /* ------------------------------------------------------------------------
     9. MULTI-STEP CONTACT WIZARD MODAL
     ------------------------------------------------------------------------ */
  const contactModal = document.getElementById("contactModal");
  const closeContactBtn = document.getElementById("closeContactBtn");
  const wizStepTxt = document.getElementById("wizStepTxt");
  const wizBar = document.getElementById("wizBar");
  const wizBody = document.getElementById("wizBody");

  const wizState = {
    step: 1,
    topic: "AI / ML Model or Pipeline",
    timeline: "Immediate / Internship",
    name: "",
    email: "",
    details: "",
  };

  const topics = [
    "AI / ML Model or Pipeline",
    "Computer Vision / CCTV System",
    "Full-Stack Web Application",
    "Hackathon / Research Collaboration",
    "AI Internship / Engineering Role",
  ];

  const timelines = [
    "Immediate / Internship",
    "Within 2–4 weeks",
    "1–2 months",
    "Just exploring / Networking",
  ];

  function renderWizard() {
    if (!wizBody || !wizStepTxt || !wizBar) return;
    const s = wizState.step;
    wizStepTxt.textContent = s <= 4 ? `${s} OF 4` : "READY TO SEND";
    wizBar.style.width = `${Math.min(100, s * 25)}%`;

    if (s === 1) {
      wizBody.innerHTML = `
        <h2 class="wizard__title">Tell me what you need built.</h2>
        <p class="wizard__sub">Four quick steps — replies within one business day.</p>
        <div class="wizard__options">
          ${topics
            .map(
              (t) =>
                `<button class="wizard__opt ${wizState.topic === t ? "selected" : ""}" data-topic="${t}"><span>${t}</span><span>→</span></button>`
            )
            .join("")}
        </div>
        <div class="wizard__foot">
          <span style="font-size:0.8rem;color:#857878;">${DATA.profile.email}</span>
          <button id="wizNext" class="pill pill--light"><span>Next</span><span class="pill__badge">→</span></button>
        </div>
      `;
      wizBody.querySelectorAll("[data-topic]").forEach((b) =>
        b.addEventListener("click", () => {
          wizState.topic = b.getAttribute("data-topic");
          wizState.step = 2;
          renderWizard();
        })
      );
      document.getElementById("wizNext").addEventListener("click", () => {
        wizState.step = 2;
        renderWizard();
      });
    } else if (s === 2) {
      wizBody.innerHTML = `
        <h2 class="wizard__title">What's your timeline?</h2>
        <p class="wizard__sub">Topic: ${wizState.topic}</p>
        <div class="wizard__options">
          ${timelines
            .map(
              (t) =>
                `<button class="wizard__opt ${wizState.timeline === t ? "selected" : ""}" data-time="${t}"><span>${t}</span><span>→</span></button>`
            )
            .join("")}
        </div>
        <div class="wizard__foot">
          <button id="wizBack" class="pill pill--outline-dark">← Back</button>
          <button id="wizNext" class="pill pill--light"><span>Next</span><span class="pill__badge">→</span></button>
        </div>
      `;
      wizBody.querySelectorAll("[data-time]").forEach((b) =>
        b.addEventListener("click", () => {
          wizState.timeline = b.getAttribute("data-time");
          wizState.step = 3;
          renderWizard();
        })
      );
      document.getElementById("wizBack").addEventListener("click", () => {
        wizState.step = 1;
        renderWizard();
      });
      document.getElementById("wizNext").addEventListener("click", () => {
        wizState.step = 3;
        renderWizard();
      });
    } else if (s === 3) {
      wizBody.innerHTML = `
        <h2 class="wizard__title">How can I reach you?</h2>
        <p class="wizard__sub">Your name, email, and a quick note on the project or role.</p>
        <input id="wizName" class="wizard__input" type="text" placeholder="Your name" value="${wizState.name}" />
        <input id="wizEmail" class="wizard__input" type="email" placeholder="you@company.com" value="${wizState.email}" />
        <textarea id="wizDetails" class="wizard__textarea" placeholder="Brief description, links, or role details...">${wizState.details}</textarea>
        <div class="wizard__foot">
          <button id="wizBack" class="pill pill--outline-dark">← Back</button>
          <button id="wizNext" class="pill pill--light"><span>Review &amp; Send</span><span class="pill__badge">→</span></button>
        </div>
      `;
      document.getElementById("wizBack").addEventListener("click", () => {
        wizState.step = 2;
        renderWizard();
      });
      document.getElementById("wizNext").addEventListener("click", () => {
        wizState.name = document.getElementById("wizName").value.trim();
        wizState.email = document.getElementById("wizEmail").value.trim();
        wizState.details = document.getElementById("wizDetails").value.trim();
        wizState.step = 4;
        renderWizard();
      });
    } else {
      const subject = encodeURIComponent(`[Portfolio] ${wizState.topic} (${wizState.timeline})`);
      const body = encodeURIComponent(
        `Hi Aarav,\n\nName: ${wizState.name || "—"}\nEmail: ${wizState.email || "—"}\nTopic: ${wizState.topic}\nTimeline: ${wizState.timeline}\n\nDetails:\n${wizState.details || "Let's connect!"}`
      );
      const mailto = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;

      wizBody.innerHTML = `
        <h2 class="wizard__title">Ready to connect.</h2>
        <p class="wizard__sub">Send directly via your email client or copy Aarav's address below.</p>
        <div style="padding:1rem;border-radius:0.875rem;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);font-size:0.88rem;line-height:1.6;margin-bottom:1.25rem;">
          <div><strong>Topic:</strong> ${wizState.topic}</div>
          <div><strong>Timeline:</strong> ${wizState.timeline}</div>
          <div><strong>Email:</strong> ${DATA.profile.email}</div>
          <div><strong>Phone:</strong> ${DATA.profile.phone}</div>
        </div>
        <div class="wizard__foot">
          <button id="wizBack" class="pill pill--outline-dark">← Edit</button>
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <button id="wizCopy" class="pill pill--outline-dark">Copy Email</button>
            <a href="${mailto}" class="pill pill--light"><span>Open Email</span><span class="pill__badge">→</span></a>
          </div>
        </div>
      `;
      document.getElementById("wizBack").addEventListener("click", () => {
        wizState.step = 3;
        renderWizard();
      });
      document.getElementById("wizCopy").addEventListener("click", async (e) => {
        try {
          await navigator.clipboard.writeText(DATA.profile.email);
          e.currentTarget.textContent = "Copied ✓";
        } catch {}
      });
    }
  }

  function openContact() {
    closeMobileMenu();
    wizState.step = 1;
    renderWizard();
    if (contactModal) {
      contactModal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  }

  function closeContact() {
    if (contactModal) {
      contactModal.classList.remove("open");
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll("[data-open-contact]").forEach((el) => {
    el.addEventListener("click", openContact);
  });
  if (closeContactBtn) closeContactBtn.addEventListener("click", closeContact);
  if (contactModal) {
    contactModal.addEventListener("click", (e) => {
      if (e.target === contactModal) closeContact();
    });
  }
})();
