/* ==========================================================================
   AARAV PATEL — INTERACTIVE LIVE DEMO ENGINE (ALL PROJECTS)
   Self-contained interactive sandboxes inside the portfolio modal.
   ========================================================================== */
(function () {
  const modal = document.getElementById("demoModal");
  const closeBtn = document.getElementById("closeDemoBtn");
  const titleEl = document.getElementById("demoTitle");
  const subEl = document.getElementById("demoSub");
  const bodyEl = document.getElementById("demoBody");

  if (!modal || !bodyEl) return;

  let cleanupFn = null;

  function setCleanup(fn) {
    if (cleanupFn) {
      try { cleanupFn(); } catch {}
    }
    cleanupFn = fn || null;
  }

  function closeDemo() {
    setCleanup(null);
    modal.classList.remove("open");
    const roomOpen = document.getElementById("roomOverlay")?.classList.contains("open");
    if (!roomOpen) {
      document.body.style.overflow = "";
      if (window.__portfolioLenis) window.__portfolioLenis.start();
    }
  }

  if (closeBtn) closeBtn.addEventListener("click", closeDemo);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeDemo();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeDemo();
  });

  /* ------------------------------------------------------------------------
     DEMO RENDERERS BY PROJECT mockupType
     ------------------------------------------------------------------------ */
  const DEMOS = {
    railmind(root) {
      const corridors = {
        "DEL-MUM": { name: "Delhi – Mumbai (WR)", avail: 88, trains: 48, risk: "Low (0.14)" },
        "DEL-HWH": { name: "Delhi – Howrah (ECR)", avail: 72, trains: 62, risk: "High (0.76)" },
        "DEL-MAS": { name: "Delhi – Chennai (SCR)", avail: 61, trains: 35, risk: "Critical (0.89)" },
      };
      let current = "DEL-HWH";
      let optimized = false;

      function render() {
        const c = corridors[current];
        const avail = optimized ? Math.min(97, c.avail + 19) : c.avail;
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${Object.keys(corridors).map((k) => `<button class="dm-chip ${k === current ? "active" : ""}" data-cor="${k}">${corridors[k].name}</button>`).join("")}
            </div>
            <button id="rmSolve" class="pill pill--light"><span>${optimized ? "Re-run CP-SAT" : "Run CP-SAT Optimizer"}</span><span class="pill__badge">▶</span></button>
          </div>
          <div class="dm-kpis">
            <div class="dm-kpi"><span>Corridor Availability</span><strong>${avail}%</strong></div>
            <div class="dm-kpi"><span>Protected Trains</span><strong>${c.trains}/day</strong></div>
            <div class="dm-kpi"><span>XGBoost Failure Risk</span><strong>${c.risk}</strong></div>
            <div class="dm-kpi"><span>Solver Status</span><strong>${optimized ? "OPTIMAL (42ms)" : "UNPOOLED"}</strong></div>
          </div>
          <div class="dm-panel">
            <div class="dm-panel__head"><span>MAINTENANCE BLOCK GANTT (TMS + SMMS + TDMS)</span><span>${optimized ? "Bundled 02:00–05:30 Window" : "Conflicting Requests"}</span></div>
            <div class="dm-gantt">
              <div class="dm-gantt__row"><span>Track (TMS)</span><div class="dm-track"><i style="left:${optimized ? 18 : 10}%;width:28%;background:#48bb78;"></i></div></div>
              <div class="dm-gantt__row"><span>OHE Traction (TDMS)</span><div class="dm-track"><i style="left:${optimized ? 18 : 42}%;width:28%;background:#63b3ed;"></i></div></div>
              <div class="dm-gantt__row"><span>Signal &amp; Telecom (SMMS)</span><div class="dm-track"><i style="left:${optimized ? 22 : 66}%;width:24%;background:#f6ad55;"></i></div></div>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-cor]").forEach((b) =>
          b.addEventListener("click", () => {
            current = b.getAttribute("data-cor");
            optimized = false;
            render();
          })
        );
        root.querySelector("#rmSolve").addEventListener("click", () => {
          optimized = true;
          render();
        });
      }
      render();
    },

    quantum(root) {
      let speed = 15;
      let sea = 3;
      let fuel = "Green Methanol";
      const mult = { "MGO (Baseline)": 1.0, "LNG": 0.82, "Green Methanol": 0.41 };

      function render() {
        const baseTons = (0.011 * Math.pow(speed, 2.4) + sea * 1.9).toFixed(1);
        const co2Save = Math.round((1 - mult[fuel]) * 100 + (18 - speed) * 1.4);
        root.innerHTML = `
          <div class="dm-grid2">
            <div class="dm-panel">
              <div class="dm-panel__head"><span>QPSO ROUTE &amp; PROPULSION INPUTS</span></div>
              <label class="dm-field">Vessel Speed: <strong id="qfSpd">${speed} kn</strong>
                <input id="qfSpeedIn" type="range" min="10" max="22" value="${speed}" />
              </label>
              <label class="dm-field">Sea State (Beaufort): <strong id="qfSea">${sea}</strong>
                <input id="qfSeaIn" type="range" min="1" max="7" value="${sea}" />
              </label>
              <div class="dm-pills" style="margin-top:0.75rem;">
                ${Object.keys(mult).map((f) => `<button class="dm-chip ${f === fuel ? "active" : ""}" data-fuel="${f}">${f}</button>`).join("")}
              </div>
            </div>
            <div class="dm-panel">
              <div class="dm-panel__head"><span>BI-LSTM + SHAP PREDICTION</span></div>
              <div class="dm-kpis" style="grid-template-columns:1fr 1fr;">
                <div class="dm-kpi"><span>Fuel Burn</span><strong>${baseTons} t/day</strong></div>
                <div class="dm-kpi"><span>CO₂ Reduction</span><strong>${Math.max(4, co2Save)}%</strong></div>
              </div>
              <div class="dm-bars" style="margin-top:0.85rem;">
                <div><span>Speed³ Hydrodynamic Drag</span><div class="dm-bar"><i style="width:${Math.min(96, speed * 4.2)}%"></i></div></div>
                <div><span>Wave / Sea State Impact</span><div class="dm-bar"><i style="width:${sea * 13}%"></i></div></div>
                <div><span>Fuel Carbon Intensity</span><div class="dm-bar"><i style="width:${mult[fuel] * 90}%"></i></div></div>
              </div>
            </div>
          </div>
        `;
        root.querySelector("#qfSpeedIn").addEventListener("input", (e) => {
          speed = Number(e.target.value);
          render();
        });
        root.querySelector("#qfSeaIn").addEventListener("input", (e) => {
          sea = Number(e.target.value);
          render();
        });
        root.querySelectorAll("[data-fuel]").forEach((b) =>
          b.addEventListener("click", () => {
            fuel = b.getAttribute("data-fuel");
            render();
          })
        );
      }
      render();
    },

    pashu(root) {
      const symptoms = ["High Fever", "Mouth Blisters", "Excessive Salivation", "Swollen Throat", "Labored Breathing", "Lameness"];
      const active = new Set(["High Fever", "Mouth Blisters"]);
      let species = "Cattle";

      function diagnose() {
        if (active.has("Mouth Blisters") || active.has("Lameness")) {
          return { name: "Foot-and-Mouth Disease (FMD)", conf: 94.2, risk: "HIGH OUTBREAK RISK", action: "Isolate herd immediately, disinfect sheds, notify district veterinary officer." };
        }
        if (active.has("Swollen Throat") || active.has("Labored Breathing")) {
          return { name: "Haemorrhagic Septicaemia (HS)", conf: 91.5, risk: "CRITICAL", action: "Administer emergency antibiotic protocol & check nearby water sources." };
        }
        return { name: "Seasonal Viral Pyrexia", conf: 78.4, risk: "MODERATE", action: "Monitor temperature every 6 hours and provide oral electrolytes." };
      }

      function render() {
        const res = diagnose();
        root.innerHTML = `
          <div class="dm-grid2">
            <div class="dm-panel">
              <div class="dm-panel__head"><span>SELECT ANIMAL &amp; SYMPTOMS</span></div>
              <div class="dm-pills" style="margin-bottom:0.85rem;">
                ${["Cattle", "Buffalo", "Goat"].map((s) => `<button class="dm-chip ${s === species ? "active" : ""}" data-sp="${s}">${s}</button>`).join("")}
              </div>
              <div class="dm-pills">
                ${symptoms.map((sym) => `<button class="dm-chip ${active.has(sym) ? "active" : ""}" data-sym="${sym}">${active.has(sym) ? "✓ " : ""}${sym}</button>`).join("")}
              </div>
            </div>
            <div class="dm-panel">
              <div class="dm-panel__head"><span>ML DIAGNOSTIC OUTPUT (${species.toUpperCase()})</span><span>${res.risk}</span></div>
              <div style="font-size:1.35rem;font-weight:700;margin:0.4rem 0;">${res.name}</div>
              <div style="font-family:var(--font-mono);font-size:0.78rem;color:#68d391;margin-bottom:0.85rem;">Model Confidence: ${res.conf}%</div>
              <p style="font-size:0.88rem;opacity:0.85;line-height:1.55;">${res.action}</p>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-sp]").forEach((b) =>
          b.addEventListener("click", () => { species = b.getAttribute("data-sp"); render(); })
        );
        root.querySelectorAll("[data-sym]").forEach((b) =>
          b.addEventListener("click", () => {
            const sym = b.getAttribute("data-sym");
            if (active.has(sym)) active.delete(sym); else active.add(sym);
            render();
          })
        );
      }
      render();
    },

    greenai(root) {
      let text = "The cinematography and pacing were genuinely unforgettable!";
      const models = [
        { name: "DistilBERT (66M)", acc: "91.4%", energy: "0.42 mWh / query", co2: "-32.5% energy", ms: "14 ms" },
        { name: "Twitter-RoBERTa (125M)", acc: "83.4%", energy: "0.62 mWh / query", co2: "Baseline", ms: "29 ms" },
      ];

      function render() {
        const negWords = ["bad", "boring", "terrible", "worst", "awful", "slow"];
        const isNeg = negWords.some((w) => text.toLowerCase().includes(w));
        const label = isNeg ? "NEGATIVE (0.94)" : "POSITIVE (0.97)";
        root.innerHTML = `
          <div class="dm-panel" style="margin-bottom:1rem;">
            <div class="dm-panel__head"><span>LIVE SENTIMENT INPUT (IMDb BENCHMARK)</span><span>${label}</span></div>
            <input id="gaInput" class="wizard__input" style="margin:0.5rem 0 0;" value="${text.replace(/"/g, "&quot;")}" placeholder="Type a movie review..." />
          </div>
          <div class="dm-grid2">
            ${models
              .map(
                (m, idx) => `
              <div class="dm-panel" style="${idx === 0 ? "border-color:#68d391;" : ""}">
                <div class="dm-panel__head"><span>${m.name}</span><span>${m.co2}</span></div>
                <div class="dm-kpis" style="grid-template-columns:1fr 1fr;margin-top:0.5rem;">
                  <div class="dm-kpi"><span>Accuracy</span><strong>${m.acc}</strong></div>
                  <div class="dm-kpi"><span>CodeCarbon</span><strong>${m.energy}</strong></div>
                  <div class="dm-kpi"><span>Latency</span><strong>${m.ms}</strong></div>
                  <div class="dm-kpi"><span>Prediction</span><strong>${label.split(" ")[0]}</strong></div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        `;
        root.querySelector("#gaInput").addEventListener("change", (e) => {
          text = e.target.value;
          render();
        });
      }
      render();
    },

    theater(root) {
      let L = 22, W = 15, H = 10;
      function render() {
        const vol = L * W * H;
        const sys = vol > 3000 ? "Floorstanding Towers (250W)" : vol > 1500 ? "Large Bookshelf / On-Wall (140W)" : "Compact Monitors (85W)";
        const sub = vol > 3000 ? "Dual 15-inch Subwoofers" : "12-inch Powered Subwoofer";
        const seatDist = (L * 0.66).toFixed(1);
        root.innerHTML = `
          <div class="dm-grid2">
            <div class="dm-panel">
              <div class="dm-panel__head"><span>ROOM DIMENSIONS (FEET)</span><span>${vol} ft³</span></div>
              <label class="dm-field">Length: <strong>${L} ft</strong><input id="thL" type="range" min="12" max="32" value="${L}" /></label>
              <label class="dm-field">Width: <strong>${W} ft</strong><input id="thW" type="range" min="10" max="24" value="${W}" /></label>
              <label class="dm-field">Height: <strong>${H} ft</strong><input id="thH" type="range" min="8" max="15" value="${H}" /></label>
              <div style="margin-top:0.85rem;font-size:0.88rem;line-height:1.6;">
                <div><strong>Recommended:</strong> ${sys}</div>
                <div><strong>Subwoofer:</strong> ${sub}</div>
                <div><strong>Sweet Spot (66% rule):</strong> ${seatDist} ft from screen</div>
              </div>
            </div>
            <div class="dm-panel" style="display:grid;place-items:center;">
              <svg viewBox="0 0 260 180" style="width:100%;max-width:280px;">
                <rect x="20" y="15" width="220" height="150" rx="6" fill="#1c1919" stroke="#C4B0B0" stroke-width="1.5"/>
                <rect x="65" y="18" width="130" height="7" rx="2" fill="#fbd38d"/>
                <text x="130" y="38" fill="#857878" font-size="9" text-anchor="middle">PROJECTION SCREEN</text>
                <circle cx="42" cy="30" r="6" fill="#63b3ed"/><circle cx="218" cy="30" r="6" fill="#63b3ed"/>
                <circle cx="42" cy="145" r="6" fill="#63b3ed"/><circle cx="218" cy="145" r="6" fill="#63b3ed"/>
                <rect x="106" y="${15 + 150 * 0.62}" width="48" height="22" rx="5" fill="#48bb78" opacity="0.85"/>
                <text x="130" y="${15 + 150 * 0.62 + 14}" fill="#111" font-size="8" font-weight="700" text-anchor="middle">SWEET SPOT</text>
              </svg>
            </div>
          </div>
        `;
        root.querySelector("#thL").addEventListener("input", (e) => { L = +e.target.value; render(); });
        root.querySelector("#thW").addEventListener("input", (e) => { W = +e.target.value; render(); });
        root.querySelector("#thH").addEventListener("input", (e) => { H = +e.target.value; render(); });
      }
      render();
    },

    surveil(root) {
      const scenes = [
        { id: "day", label: "Highway Day", plate: "GJ 18 AB 3420", conf: 98.4, status: "CLEAR", color: "#68d391" },
        { id: "night", label: "Night Glare", plate: "GJ 01 XY 8821", conf: 95.1, status: "CLAHE RESCUED", color: "#63b3ed" },
        { id: "hot", label: "Hotlist Alert", plate: "MH 12 ST 0042", conf: 97.6, status: "WATCHLIST: STOLEN", color: "#fc8181" },
      ];
      let sel = 0;
      let clahe = true;

      function render() {
        const s = scenes[sel];
        const effConf = clahe ? s.conf : (s.conf - 11.4).toFixed(1);
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${scenes.map((sc, i) => `<button class="dm-chip ${i === sel ? "active" : ""}" data-sc="${i}">${sc.label}</button>`).join("")}
            </div>
            <button id="svClahe" class="dm-chip ${clahe ? "active" : ""}">CLAHE + De-skew: ${clahe ? "ON" : "OFF"}</button>
          </div>
          <div class="dm-grid2">
            <div class="dm-panel" style="display:flex;flex-direction:column;justify-content:space-between;min-height:13rem;background:#0f1116;">
              <div class="dm-panel__head"><span>● RTSP CAM-04</span><span style="color:${s.color};">${s.status}</span></div>
              <div style="margin:auto;padding:1.25rem 2rem;border:2px dashed ${s.color};border-radius:0.75rem;text-align:center;">
                <div style="font-family:var(--font-mono);font-size:1.75rem;font-weight:700;letter-spacing:0.16em;color:#fbd38d;">${s.plate}</div>
                <div style="font-size:0.75rem;opacity:0.75;margin-top:0.3rem;">YOLOv9 + CCT OCR · ${effConf}% confidence</div>
              </div>
              <div style="font-family:var(--font-mono);font-size:0.7rem;opacity:0.65;">Multi-frame consensus tracker active</div>
            </div>
            <div class="dm-panel">
              <div class="dm-panel__head"><span>SQLITE SIGHTINGS LOG</span></div>
              <div class="dm-log">
                ${scenes.map((x) => `<div class="dm-log__row"><strong>${x.plate}</strong><span>${x.label}</span><span style="color:${x.color};">${x.status}</span></div>`).join("")}
              </div>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-sc]").forEach((b) =>
          b.addEventListener("click", () => { sel = +b.getAttribute("data-sc"); render(); })
        );
        root.querySelector("#svClahe").addEventListener("click", () => { clahe = !clahe; render(); });
      }
      render();
    },

    cctv(root) {
      const events = [
        { name: "Aarav Patel", role: "Authorized Staff", action: "CHECK-IN (IN)", alert: false },
        { name: "Riya Mehta", role: "Lab Member", action: "CHECK-OUT (OUT)", alert: false },
        { name: "Unknown Visitor", role: "Unregistered Face", action: "INTRUDER ALERT · SIREN", alert: true },
      ];
      let idx = 0;

      function render() {
        const e = events[idx];
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${events.map((ev, i) => `<button class="dm-chip ${i === idx ? "active" : ""}" data-ev="${i}">Simulate: ${ev.name}</button>`).join("")}
            </div>
          </div>
          <div class="dm-panel" style="border-color:${e.alert ? "#fc8181" : "#68d391"};">
            <div class="dm-panel__head"><span>YUNET + SFACE 128D STREAM</span><span style="color:${e.alert ? "#fc8181" : "#68d391"};">${e.action}</span></div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem;margin-top:0.85rem;">
              <div class="dm-kpi"><span>Subject</span><strong>${e.name}</strong></div>
              <div class="dm-kpi"><span>Clearance</span><strong>${e.role}</strong></div>
              <div class="dm-kpi"><span>Cosine Similarity</span><strong>${e.alert ? "0.21 (Below 0.45)" : "0.78 (Match)"}</strong></div>
              <div class="dm-kpi"><span>SQLite WAL Audit</span><strong>Logged ✓</strong></div>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-ev]").forEach((b) =>
          b.addEventListener("click", () => { idx = +b.getAttribute("data-ev"); render(); })
        );
      }
      render();
    },

    handsign(root) {
      const signs = [
        { label: "Hello", emoji: "👋", phrase: "Hello, nice to meet you!", conf: "96.4%" },
        { label: "Thank You", emoji: "🙏", phrase: "Thank you very much.", conf: "94.8%" },
        { label: "Yes", emoji: "👍", phrase: "Yes, I agree.", conf: "97.2%" },
        { label: "Help", emoji: "🆘", phrase: "I need assistance please.", conf: "92.1%" },
      ];
      let sel = 0;
      let emotion = "Focused (89%)";

      function speak(text) {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(text);
          u.rate = 1.0;
          window.speechSynthesis.speak(u);
        }
      }

      function render() {
        const s = signs[sel];
        root.innerHTML = `
          <div class="dm-grid2">
            <div class="dm-panel">
              <div class="dm-panel__head"><span>MEDIAPIPE GESTURE CLASSIFIER</span><span>${s.conf}</span></div>
              <div class="dm-pills" style="margin:0.75rem 0;">
                ${signs.map((x, i) => `<button class="dm-chip ${i === sel ? "active" : ""}" data-sg="${i}">${x.emoji} ${x.label}</button>`).join("")}
              </div>
              <div style="padding:1rem;border-radius:0.75rem;background:rgba(255,255,255,0.04);display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <div style="font-size:0.72rem;color:#A49898;">SPEECH OUTPUT</div>
                  <div style="font-weight:600;margin-top:0.2rem;">"${s.phrase}"</div>
                </div>
                <button id="hsSpeak" class="pill pill--light"><span>Speak</span><span class="pill__badge">🔊</span></button>
              </div>
            </div>
            <div class="dm-panel">
              <div class="dm-panel__head"><span>CNN EMOTION PIPELINE (5 CLASSES)</span><span>${emotion}</span></div>
              <div class="dm-pills" style="margin-top:0.75rem;">
                ${["Focused (89%)", "Happy (92%)", "Neutral (87%)", "Surprised (85%)"].map((em) => `<button class="dm-chip ${em === emotion ? "active" : ""}" data-em="${em}">${em}</button>`).join("")}
              </div>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-sg]").forEach((b) =>
          b.addEventListener("click", () => { sel = +b.getAttribute("data-sg"); render(); })
        );
        root.querySelectorAll("[data-em]").forEach((b) =>
          b.addEventListener("click", () => { emotion = b.getAttribute("data-em"); render(); })
        );
        root.querySelector("#hsSpeak").addEventListener("click", () => speak(s.phrase));
      }
      render();
    },

    enterprise(root) {
      const cams = ["Cam-01 Main Gate", "Cam-02 Lobby", "Cam-03 Lab Corridor", "Cam-04 Parking"];
      let activeCam = 0;

      function render() {
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${cams.map((c, i) => `<button class="dm-chip ${i === activeCam ? "active" : ""}" data-cam="${i}">${c}</button>`).join("")}
            </div>
          </div>
          <div class="dm-kpis">
            <div class="dm-kpi"><span>Active Feed</span><strong>${cams[activeCam]}</strong></div>
            <div class="dm-kpi"><span>Global Track ID</span><strong>#TRK-409</strong></div>
            <div class="dm-kpi"><span>Qdrant Vector Search</span><strong>4.2 ms</strong></div>
            <div class="dm-kpi"><span>Prometheus Stream</span><strong>29.8 FPS</strong></div>
          </div>
          <div class="dm-panel" style="margin-top:0.85rem;">
            <div class="dm-panel__head"><span>CROSS-CAMERA TOPOLOGY PATH</span></div>
            <div style="display:flex;flex-wrap:wrap;gap:0.6rem;margin-top:0.5rem;">
              ${cams.map((c, i) => `<span class="dm-chip ${i <= activeCam ? "active" : ""}">${i + 1}. ${c}</span>`).join(" → ")}
            </div>
          </div>
        `;
        root.querySelectorAll("[data-cam]").forEach((b) =>
          b.addEventListener("click", () => { activeCam = +b.getAttribute("data-cam"); render(); })
        );
      }
      render();
    },

    alpr(root) {
      let plate = "GJ01AB1234";
      function render() {
        const normalized = plate.toUpperCase().replace(/[^A-Z0-9]/g, "");
        root.innerHTML = `
          <div class="dm-panel">
            <div class="dm-panel__head"><span>FASTALPR + FACEGUARD WATCHLIST TESTER</span></div>
            <input id="alprIn" class="wizard__input" style="margin-top:0.6rem;" value="${plate}" placeholder="Enter plate (e.g. GJ01AB1234)" />
            <div class="dm-kpis" style="margin-top:0.65rem;">
              <div class="dm-kpi"><span>Normalized OCR</span><strong>${normalized || "—"}</strong></div>
              <div class="dm-kpi"><span>ONNX Runtime</span><strong>11.8 ms/frame</strong></div>
              <div class="dm-kpi"><span>Watchlist Match</span><strong>${normalized.endsWith("00") ? "FLAGGED" : "CLEAR"}</strong></div>
            </div>
          </div>
        `;
        root.querySelector("#alprIn").addEventListener("input", (e) => { plate = e.target.value; render(); });
      }
      render();
    },

    rentpartner(root) {
      const listings = [
        { city: "Bengaluru", area: "Koramangala 4th Block", rent: 14500, match: 94, veg: true, title: "Sunny 2BHK Private Room" },
        { city: "Pune", area: "Viman Nagar", rent: 11000, match: 88, veg: true, title: "Tech Park Shared Flat" },
        { city: "Mumbai", area: "Andheri West", rent: 18500, match: 79, veg: false, title: "Metro-Adjacent Studio Share" },
        { city: "Delhi", area: "Hauz Khas", rent: 13000, match: 91, veg: true, title: "Student Team-Up Flat" },
      ];
      let city = "All";
      let maxRent = 20000;
      let vegOnly = false;
      let sent = null;

      function render() {
        const filtered = listings.filter(
          (l) => (city === "All" || l.city === city) && l.rent <= maxRent && (!vegOnly || l.veg)
        );
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${["All", "Bengaluru", "Pune", "Mumbai", "Delhi"].map((c) => `<button class="dm-chip ${c === city ? "active" : ""}" data-city="${c}">${c}</button>`).join("")}
              <button id="rpVeg" class="dm-chip ${vegOnly ? "active" : ""}">Veg Only</button>
            </div>
            <label style="font-size:0.8rem;">Max ₹${maxRent.toLocaleString("en-IN")} <input id="rpRent" type="range" min="10000" max="20000" step="500" value="${maxRent}" /></label>
          </div>
          <div class="dm-grid2">
            ${filtered
              .map(
                (l) => `
              <div class="dm-panel">
                <div class="dm-panel__head"><span>${l.city} · ${l.area}</span><span style="color:#68d391;">${l.match}% Match</span></div>
                <div style="font-size:1.1rem;font-weight:700;margin:0.35rem 0;">${l.title}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.75rem;">
                  <strong>₹${l.rent.toLocaleString("en-IN")}/mo</strong>
                  <button class="dm-chip ${sent === l.title ? "active" : ""}" data-intro="${l.title}">${sent === l.title ? "Intro Sent ✓" : "Send Intro"}</button>
                </div>
              </div>
            `
              )
              .join("") || `<div class="dm-panel">No listings under ₹${maxRent}. Raise budget slider!</div>`}
          </div>
        `;
        root.querySelectorAll("[data-city]").forEach((b) =>
          b.addEventListener("click", () => { city = b.getAttribute("data-city"); render(); })
        );
        root.querySelector("#rpVeg").addEventListener("click", () => { vegOnly = !vegOnly; render(); });
        root.querySelector("#rpRent").addEventListener("input", (e) => { maxRent = +e.target.value; render(); });
        root.querySelectorAll("[data-intro]").forEach((b) =>
          b.addEventListener("click", () => { sent = b.getAttribute("data-intro"); render(); })
        );
      }
      render();
    },

    vendorbridge(root) {
      const invoices = [
        { id: "INV-2041", vendor: "Apex Components", amt: "₹1,42,000", status: "Pending" },
        { id: "INV-2042", vendor: "Nova Logistics", amt: "₹84,500", status: "Approved" },
        { id: "INV-2043", vendor: "Kiran Packaging", amt: "₹39,200", status: "Pending" },
      ];
      function render() {
        root.innerHTML = `
          <div class="dm-panel">
            <div class="dm-panel__head"><span>VENDORBRIDGE PROCUREMENT CONSOLE (JWT + SQLITE)</span></div>
            <div class="dm-log" style="margin-top:0.75rem;">
              ${invoices
                .map(
                  (inv, i) => `
                <div class="dm-log__row">
                  <strong>${inv.id} · ${inv.vendor}</strong>
                  <span>${inv.amt}</span>
                  <button class="dm-chip ${inv.status === "Approved" ? "active" : ""}" data-inv="${i}">${inv.status === "Approved" ? "Approved ✓" : "Approve"}</button>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
        root.querySelectorAll("[data-inv]").forEach((b) =>
          b.addEventListener("click", () => {
            invoices[+b.getAttribute("data-inv")].status = "Approved";
            render();
          })
        );
      }
      render();
    },

    nightnav(root) {
      let mode = "Driving";
      const modes = {
        Driving: { eta: "34 min", dist: "24.6 km", route: "SG Highway · Well-lit Express Corridor" },
        Cycling: { eta: "1 hr 12 min", dist: "21.8 km", route: "Sabarmati Riverfront Path" },
        Walking: { eta: "4 hr 05 min", dist: "20.2 km", route: "Pedestrian Boulevard" },
      };
      function render() {
        const m = modes[mode];
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${Object.keys(modes).map((k) => `<button class="dm-chip ${k === mode ? "active" : ""}" data-nm="${k}">${k}</button>`).join("")}
            </div>
            <span style="font-family:var(--font-mono);font-size:0.72rem;color:#68d391;">OSRM + CARTODB DARK</span>
          </div>
          <div class="dm-panel">
            <div class="dm-panel__head"><span>GANDHINAGAR → AHMEDABAD</span><span>${m.eta} · ${m.dist}</span></div>
            <div style="margin:0.75rem 0;font-weight:600;">Recommended Route: ${m.route}</div>
            <div class="dm-log">
              <div class="dm-log__row"><span>1. Head south on Sector-11 Link Rd</span><span>2.4 km</span></div>
              <div class="dm-log__row"><span>2. Merge onto SG Highway (Night-lit)</span><span>18.1 km</span></div>
              <div class="dm-log__row"><span>3. Arrive at destination</span><span>4.1 km</span></div>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-nm]").forEach((b) =>
          b.addEventListener("click", () => { mode = b.getAttribute("data-nm"); render(); })
        );
      }
      render();
    },

    laptop(root) {
      let vol = 65;
      let locked = false;
      function render() {
        root.innerHTML = `
          <div class="dm-grid2">
            <div class="dm-panel">
              <div class="dm-panel__head"><span>LAPTOPCONTROL WEBSOCKET HUD</span><span>${locked ? "LOCKED" : "ONLINE"}</span></div>
              <label class="dm-field">System Volume: <strong>${vol}%</strong>
                <input id="lcVol" type="range" min="0" max="100" value="${vol}" />
              </label>
              <div class="dm-pills" style="margin-top:0.85rem;">
                <button id="lcLock" class="dm-chip ${locked ? "active" : ""}">${locked ? "Unlock Demo" : "Lock Screen"}</button>
                <button id="lcPing" class="dm-chip">Ping Telegram Bot</button>
              </div>
              <div id="lcToast" style="margin-top:0.65rem;font-size:0.8rem;color:#68d391;"></div>
            </div>
            <div class="dm-panel">
              <div class="dm-panel__head"><span>TECHLEAD FIREBASE API</span></div>
              <div class="dm-kpis" style="grid-template-columns:1fr 1fr;margin-top:0.5rem;">
                <div class="dm-kpi"><span>GET /api/projects</span><strong>200 OK</strong></div>
                <div class="dm-kpi"><span>GET /api/tasks</span><strong>200 OK</strong></div>
              </div>
            </div>
          </div>
        `;
        root.querySelector("#lcVol").addEventListener("input", (e) => { vol = +e.target.value; render(); });
        root.querySelector("#lcLock").addEventListener("click", () => { locked = !locked; render(); });
        root.querySelector("#lcPing").addEventListener("click", () => {
          root.querySelector("#lcToast").textContent = "Telegram bot command /status acknowledged ✓";
        });
      }
      render();
    },

    db(root) {
      const seats = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"];
      const booked = new Set(["A2", "B3"]);
      function render() {
        root.innerHTML = `
          <div class="dm-grid2">
            <div class="dm-panel">
              <div class="dm-panel__head"><span>3NF BOOKING TRIGGER SIMULATOR</span><span>${booked.size} SEATS LOCKED</span></div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.5rem;margin-top:0.85rem;">
                ${seats.map((s) => `<button class="dm-chip ${booked.has(s) ? "active" : ""}" data-seat="${s}">${s}</button>`).join("")}
              </div>
            </div>
            <div class="dm-panel">
              <div class="dm-panel__head"><span>MYSQL 3NF EXECUTED SQL</span></div>
              <pre style="font-family:var(--font-mono);font-size:0.74rem;line-height:1.5;color:#95e0b8;white-space:pre-wrap;">CALL sp_book_seats('${Array.from(booked).join(",")}');\n-- Trigger trg_lock_seat executed\n-- 9 normalized tables verified</pre>
            </div>
          </div>
        `;
        root.querySelectorAll("[data-seat]").forEach((b) =>
          b.addEventListener("click", () => {
            const s = b.getAttribute("data-seat");
            if (booked.has(s)) booked.delete(s); else booked.add(s);
            render();
          })
        );
      }
      render();
    },

    wifi(root) {
      let people = 2;
      let t = 0;
      let raf = null;

      root.innerHTML = `
        <div class="dm-toolbar">
          <div class="dm-pills">
            <button id="wfSub" class="dm-chip">− Remove Person</button>
            <button id="wfAdd" class="dm-chip">+ Add Person</button>
          </div>
          <strong id="wfCount" style="font-family:var(--font-mono);color:#76e4f7;">DETECTED: 2 PERSONS</strong>
        </div>
        <div class="dm-panel">
          <div class="dm-panel__head"><span>LIVE ESP32 CSI X-RAY HEATMAP</span><span>SUBCARRIER 52-CH</span></div>
          <canvas id="wfCanvas" width="640" height="210" style="width:100%;height:210px;border-radius:0.65rem;background:#090b0f;margin-top:0.5rem;"></canvas>
        </div>
      `;

      const canvas = root.querySelector("#wfCanvas");
      const ctx = canvas.getContext("2d");
      const countEl = root.querySelector("#wfCount");

      root.querySelector("#wfAdd").addEventListener("click", () => {
        people = Math.min(6, people + 1);
        countEl.textContent = `DETECTED: ${people} PERSON${people === 1 ? "" : "S"}`;
      });
      root.querySelector("#wfSub").addEventListener("click", () => {
        people = Math.max(0, people - 1);
        countEl.textContent = `DETECTED: ${people} PERSON${people === 1 ? "" : "S"}`;
      });

      function draw() {
        t += 0.035;
        ctx.fillStyle = "rgba(9, 11, 15, 0.25)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < people; i++) {
          const x = 110 + i * 95 + Math.sin(t + i * 1.4) * 28;
          const y = 105 + Math.cos(t * 0.8 + i) * 32;
          const g = ctx.createRadialGradient(x, y, 4, x, y, 58);
          g.addColorStop(0, "rgba(255, 165, 72, 0.85)");
          g.addColorStop(0.5, "rgba(56, 178, 172, 0.35)");
          g.addColorStop(1, "rgba(0, 0, 0, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 58, 0, Math.PI * 2);
          ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
      setCleanup(() => cancelAnimationFrame(raf));
    },

    water(root) {
      let state = "Normal Flow";
      const states = {
        "Normal Flow": { flow: "12.4 L/min", vib: "0.08 g", prob: "4%", color: "#68d391" },
        "Pinhole Leak": { flow: "14.1 L/min", vib: "0.42 g", prob: "87%", color: "#f6ad55" },
        "Burst Pipe": { flow: "29.8 L/min", vib: "1.35 g", prob: "99%", color: "#fc8181" },
      };
      function render() {
        const s = states[state];
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${Object.keys(states).map((k) => `<button class="dm-chip ${k === state ? "active" : ""}" data-wt="${k}">${k}</button>`).join("")}
            </div>
          </div>
          <div class="dm-kpis">
            <div class="dm-kpi"><span>Flow Sensor</span><strong>${s.flow}</strong></div>
            <div class="dm-kpi"><span>Vibration MEMS</span><strong>${s.vib}</strong></div>
            <div class="dm-kpi"><span>RF + SVM Leak Prob</span><strong style="color:${s.color};">${s.prob}</strong></div>
          </div>
        `;
        root.querySelectorAll("[data-wt]").forEach((b) =>
          b.addEventListener("click", () => { state = b.getAttribute("data-wt"); render(); })
        );
      }
      render();
    },

    saliip(root) {
      const districts = [
        { name: "Guwahati (Assam)", risk: "LOW (24)", alert: "NH-27 Clear · 14 Convoys" },
        { name: "Shillong (Meghalaya)", risk: "MODERATE (58)", alert: "NH-6 Fog Advisory" },
        { name: "Gangtok (Sikkim)", risk: "HIGH (84)", alert: "NH-10 Landslide Reroute Active" },
        { name: "Imphal (Manipur)", risk: "MODERATE (51)", alert: "NH-2 Supply Convoy Priority" },
      ];
      let sel = 2;
      function render() {
        const d = districts[sel];
        root.innerHTML = `
          <div class="dm-toolbar">
            <div class="dm-pills">
              ${districts.map((x, i) => `<button class="dm-chip ${i === sel ? "active" : ""}" data-dist="${i}">${x.name.split(" ")[0]}</button>`).join("")}
            </div>
          </div>
          <div class="dm-panel">
            <div class="dm-panel__head"><span>${d.name}</span><span>RISK INDEX: ${d.risk}</span></div>
            <div style="font-size:1.15rem;font-weight:600;margin-top:0.65rem;">${d.alert}</div>
            <p style="font-size:0.84rem;opacity:0.78;margin-top:0.45rem;">Covering 15 North-East India districts with live convoy telemetry &amp; hazard rerouting.</p>
          </div>
        `;
        root.querySelectorAll("[data-dist]").forEach((b) =>
          b.addEventListener("click", () => { sel = +b.getAttribute("data-dist"); render(); })
        );
      }
      render();
    },

    kaliai(root) {
      const out = ["KaliAI Ethical Hacking Simulator v1.0 — type 'help', 'nmap', 'ifconfig', or 'clear'"];
      const replies = {
        help: "Commands: help | nmap | ifconfig | whois | clear",
        nmap: "Starting Nmap 7.95 — 22/tcp open ssh, 80/tcp open http, 443/tcp open https",
        ifconfig: "eth0: inet 10.0.2.15  netmask 255.255.255.0  broadcast 10.0.2.255",
        whois: "Domain: example-lab.local | Lab Status: Authorized Sandbox",
      };

      function render() {
        root.innerHTML = `
          <div class="dm-panel" style="background:#0c0d10;font-family:var(--font-mono);font-size:0.8rem;">
            <div class="dm-panel__head"><span>KALIAI TERMINAL SIMULATOR</span></div>
            <div style="min-height:9rem;max-height:13rem;overflow-y:auto;line-height:1.65;color:#95e0b8;margin-block:0.65rem;">
              ${out.map((l) => `<div>${l}</div>`).join("")}
            </div>
            <div style="display:flex;gap:0.5rem;">
              <input id="kaCmd" class="wizard__input" style="margin:0;flex:1;" placeholder="root@kali:~# type command..." />
              <button id="kaRun" class="dm-chip active">Run</button>
            </div>
          </div>
        `;
        const inp = root.querySelector("#kaCmd");
        const run = () => {
          const cmd = inp.value.trim().toLowerCase();
          if (!cmd) return;
          if (cmd === "clear") { out.length = 0; }
          else {
            out.push(`root@kali:~# ${cmd}`);
            out.push(replies[cmd] || `Unknown command '${cmd}'. Try 'help'.`);
          }
          render();
          root.querySelector("#kaCmd")?.focus();
        };
        root.querySelector("#kaRun").addEventListener("click", run);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
      }
      render();
    },
  };

  window.openProjectDemo = function (project) {
    if (!project) return;
    setCleanup(null);
    if (titleEl) titleEl.textContent = project.title;
    if (subEl) subEl.textContent = project.subtitle;

    const renderer = DEMOS[project.mockupType];
    if (renderer) {
      renderer(bodyEl);
    } else {
      bodyEl.innerHTML = `<div class="dm-panel"><p>${project.description}</p></div>`;
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    if (window.__portfolioLenis) window.__portfolioLenis.stop();
  };
})();
