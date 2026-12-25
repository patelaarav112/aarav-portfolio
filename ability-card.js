/* ==========================================================================
   3D INTERACTIVE HOLOGRAPHIC ABILITY CARD & EMBER PARTICLES (rAF LERP)
   ========================================================================== */
(function () {
  const modal = document.getElementById("abilityModal");
  const openBtn = document.getElementById("openAbilityBtn");
  const closeBtn = document.getElementById("closeAbilityBtn");
  const card = document.getElementById("acCard");
  const statsContainer = document.getElementById("acStats");
  const canvas = document.getElementById("acEmbers");

  if (!modal || !card || !window.PORTFOLIO_DATA) return;

  const { abilityStats, abilityMeta } = window.PORTFOLIO_DATA.profile;

  if (statsContainer) {
    const rowsHtml = abilityStats
      .map((s) => {
        const dots = Array.from({ length: 10 }, (_, idx) =>
          `<i class="${idx < s.dots ? "on" : ""}"></i>`
        ).join("");
        return `
          <div class="ac-stat">
            <span>${s.label}</span>
            <span class="ac-dots" aria-hidden="true">${dots}</span>
            <b>${s.value}</b>
          </div>
        `;
      })
      .join("");

    const metaHtml = `
      <div class="ac-meta">
        ${abilityMeta.map((m) => `<div><span>${m.k}</span><strong>${m.v}</strong></div>`).join("")}
      </div>
    `;
    statsContainer.innerHTML = rowsHtml + metaHtml;
  }

  const foils = Array.from(card.querySelectorAll(".ac-foil"));
  let curX = 0, curY = 0, curFlip = 0;
  let targetX = 0, targetY = 0, targetFlip = 0;
  let foilX = 50, foilY = 50;
  let flipped = false;
  let dragging = false;
  let startX = 0, startY = 0;
  let rafId = null;

  function flipCard() {
    flipped = !flipped;
    targetFlip = flipped ? 180 : 0;
  }

  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    foilX = ((e.clientX - rect.left) / rect.width) * 100;
    foilY = ((e.clientY - rect.top) / rect.height) * 100;

    if (dragging) {
      targetY = Math.max(-42, Math.min(42, (e.clientX - startX) * 0.28));
      targetX = Math.max(-28, Math.min(28, -(e.clientY - startY) * 0.22));
    } else {
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetY = nx * 20;
      targetX = -ny * 18;
    }
  });

  card.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    card.style.cursor = "grabbing";
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    card.style.cursor = "grab";
    targetX = 0;
    targetY = 0;
  });

  card.addEventListener("mouseleave", () => {
    if (dragging) return;
    targetX = 0;
    targetY = 0;
  });

  card.addEventListener("dblclick", flipCard);

  window.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key.toLowerCase() === "f") flipCard();
  });

  const ctx = canvas ? canvas.getContext("2d") : null;
  let embers = [];

  function initEmbers() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    embers = Array.from({ length: 40 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.2,
      vy: 0.25 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.25,
      a: 0.25 + Math.random() * 0.6,
    }));
  }

  function loop() {
    if (!modal.classList.contains("open")) {
      rafId = null;
      return;
    }

    curX += (targetX - curX) * 0.16;
    curY += (targetY - curY) * 0.16;
    curFlip += (targetFlip - curFlip) * 0.14;

    card.style.transform = `rotateX(${curX.toFixed(2)}deg) rotateY(${(curY + curFlip).toFixed(2)}deg)`;
    for (let i = 0; i < foils.length; i++) {
      foils[i].style.setProperty("--mx", `${foilX.toFixed(1)}%`);
      foils[i].style.setProperty("--my", `${foilY.toFixed(1)}%`);
    }

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < embers.length; i++) {
        const p = embers[i];
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 180, 95, ${p.a})`;
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(loop);
  }

  function openModal() {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (window.__portfolioLenis) window.__portfolioLenis.stop();
    initEmbers();
    if (!rafId) rafId = requestAnimationFrame(loop);
    card.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    if (window.__portfolioLenis) window.__portfolioLenis.start();
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("ac-stage")) closeModal();
  });
})();
