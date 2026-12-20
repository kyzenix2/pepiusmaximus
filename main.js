const CONFIG = {
  CONTRACT_ADDRESS: "0x7f6212b46dde466c27997913c8012f0d6f21b5c1",
  X_URL: "https://x.com/Pepius_maximusX",
  TELEGRAM_URL: ""
};

const MEDIA_ITEMS = [
  {
    type: "video",
    src: "assets/video-emperor.mp4",
    poster: "assets/poster-emperor.webp",
    title: "Imperator of the Timeline",
    tag: "REEL 01 // MP4",
    filename: "pepius-emperor.mp4"
  },
  {
    type: "video",
    src: "assets/video-colosseum.mp4",
    poster: "assets/poster-colosseum.webp",
    title: "Arena of Green Candles",
    tag: "REEL 02 // MP4",
    filename: "pepius-colosseum.mp4"
  },
  {
    type: "video",
    src: "assets/video-colonnade.mp4",
    poster: "assets/poster-colonnade.webp",
    title: "The Torchlit Colonnade",
    tag: "REEL 03 // MP4",
    filename: "pepius-colonnade.mp4"
  },
  {
    type: "image",
    src: "assets/meme-2.webp",
    title: "Green Candles Arena",
    tag: "MEME 01 // ARTWORK",
    filename: "pepius-meme-01.webp"
  },
  {
    type: "image",
    src: "assets/meme-3.webp",
    title: "The Legion Rallies",
    tag: "MEME 02 // ARTWORK",
    filename: "pepius-meme-02.webp"
  },
  {
    type: "image",
    src: "assets/meme-4.webp",
    title: "Colosseum Charge",
    tag: "MEME 03 // ARTWORK",
    filename: "pepius-meme-03.webp"
  },
  {
    type: "image",
    src: "assets/meme-1.webp",
    title: "Facing the Leviathan",
    tag: "MEME 04 // ARTWORK",
    filename: "pepius-meme-04.webp"
  },
  {
    type: "image",
    src: "assets/meme-5.webp",
    title: "Lunar Legion",
    tag: "MEME 05 // ARTWORK",
    filename: "pepius-meme-05.webp"
  },
  {
    type: "image",
    src: "assets/meme-6.webp",
    title: "Duel on the Moon",
    tag: "MEME 06 // ARTWORK",
    filename: "pepius-meme-06.webp"
  }
];

const SCENARIOS = {
  pump: {
    mood: "STATUS: IMPERIAL TRIUMPH",
    morale: 99,
    composure: 100,
    quotes: [
      "Raise the crimson banners. Green candles are merely the legion marching in formation. Hail Pepius.",
      "The Colosseum shakes as another green pillar hits the sky. Keep the shields locked."
    ]
  },
  dip: {
    mood: "STATUS: SHIELD WALL",
    morale: 94,
    composure: 100,
    quotes: [
      "Red candles test the tourists. Golden armor does not rust in a storm. Hold the line.",
      "A brief shadow in the arena only makes the next sunrise brighter. Hail Pepius."
    ]
  },
  crab: {
    mood: "STATUS: PATIENT SIEGE",
    morale: 91,
    composure: 100,
    quotes: [
      "Empires are not forged in a single five-minute candle. Sharpen the memes and wait.",
      "Sideways range is where the Legion gathers strength before the gates swing open."
    ]
  },
  whale: {
    mood: "STATUS: TITAN IN THE SAND",
    morale: 97,
    composure: 100,
    quotes: [
      "A leviathan steps into the Ethereum arena. Pepius nods once and raises the blade.",
      "Big wallets come and go, but the Meme Emperor reigns eternal on the timeline."
    ]
  }
};

function wireConfig() {
  const ca = (CONFIG.CONTRACT_ADDRESS || "").trim();
  const xUrl = (CONFIG.X_URL || "").trim();
  const tgUrl = (CONFIG.TELEGRAM_URL || "").trim();

  // Wire social links (stay hidden when empty)
  document.querySelectorAll('[data-social="x"]').forEach((el) => {
    if (xUrl) {
      el.href = xUrl;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });
  document.querySelectorAll('[data-social="telegram"]').forEach((el) => {
    if (tgUrl) {
      el.href = tgUrl;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  });

  // Wire Ethereum contract links
  const buyUrl = ca
    ? `https://app.uniswap.org/swap?chain=ethereum&inputCurrency=ETH&outputCurrency=${encodeURIComponent(ca)}`
    : "https://app.uniswap.org/swap?chain=ethereum&inputCurrency=ETH";
  const chartUrl = ca
    ? `https://dexscreener.com/ethereum/${encodeURIComponent(ca)}`
    : "https://dexscreener.com/ethereum";
  const explorerUrl = ca
    ? `https://etherscan.io/token/${encodeURIComponent(ca)}`
    : "https://etherscan.io/";

  document.querySelectorAll('[data-link="buy"]').forEach((el) => { el.href = buyUrl; });
  document.querySelectorAll('[data-link="chart"]').forEach((el) => { el.href = chartUrl; });
  document.querySelectorAll('[data-link="explorer"]').forEach((el) => { el.href = explorerUrl; });

  const caValueEl = document.getElementById("ca-value");
  const caCopyBtn = document.getElementById("ca-copy-btn");
  const caCopyLabel = document.getElementById("ca-copy-label");
  const caStatusDot = document.getElementById("ca-status-dot");

  if (ca && caValueEl && caCopyBtn && caCopyLabel) {
    caValueEl.textContent = ca;
    caCopyBtn.disabled = false;
    caCopyLabel.textContent = "Copy CA";
    if (caStatusDot) caStatusDot.classList.add("is-live");

    caCopyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(ca);
        caCopyLabel.textContent = "Copied";
        setTimeout(() => { caCopyLabel.textContent = "Copy CA"; }, 1800);
      } catch (_) {
        caCopyLabel.textContent = "Select CA";
      }
    });

    fetchLiveTelemetry(ca);
  }
}

async function fetchLiveTelemetry(ca) {
  const statusEl = document.getElementById("telemetry-status");
  const priceEl = document.getElementById("stat-price");
  const changeEl = document.getElementById("stat-change");
  const liqEl = document.getElementById("stat-liq");
  const fdvEl = document.getElementById("stat-fdv");

  if (!statusEl) return;
  statusEl.textContent = "SYNCING ETHEREUM...";

  try {
    const res = await fetch(`https://api.dexscreener.com/tokens/v1/ethereum/${encodeURIComponent(ca)}`);
    if (!res.ok) throw new Error("Feed unavailable");
    const pairs = await res.json();
    const pair = Array.isArray(pairs) ? pairs[0] : null;
    if (!pair) {
      statusEl.textContent = "AWAITING POOL";
      return;
    }

    const fmtUsd = (n) => {
      if (typeof n !== "number" || Number.isNaN(n)) return "--";
      if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
      if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
      return `$${n.toFixed(2)}`;
    };

    statusEl.textContent = "LIVE ON ETHEREUM";
    if (priceEl && pair.priceUsd) priceEl.textContent = `$${pair.priceUsd}`;
    if (changeEl && pair.priceChange && typeof pair.priceChange.h24 === "number") {
      const val = pair.priceChange.h24;
      changeEl.textContent = `${val >= 0 ? "+" : ""}${val.toFixed(2)}%`;
      changeEl.style.color = val >= 0 ? "#4ade80" : "#fb7185";
    }
    if (liqEl && pair.liquidity) liqEl.textContent = fmtUsd(pair.liquidity.usd);
    if (fdvEl) fdvEl.textContent = fmtUsd(pair.fdv || pair.marketCap);
  } catch (_) {
    statusEl.textContent = "DEXSCREENER LINK READY";
  }
}

function initNav() {
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener("click", () => {
    const open = drawer.hidden;
    drawer.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  drawer.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initHeroVideo() {
  const video = document.getElementById("hero-video");
  const btn = document.getElementById("hero-mute-btn");
  const text = document.getElementById("hero-mute-text");
  if (!video || !btn || !text) return;

  const svgMuted = btn.querySelector(".svg-muted");
  const svgUnmuted = btn.querySelector(".svg-unmuted");

  btn.addEventListener("click", () => {
    video.muted = !video.muted;
    text.textContent = video.muted ? "Unmute" : "Mute";
    if (svgMuted) svgMuted.hidden = !video.muted;
    if (svgUnmuted) svgUnmuted.hidden = video.muted;
    video.play().catch(() => {});
  });
}

function initArena() {
  const tabs = document.querySelectorAll(".scenario-btn");
  const moodEl = document.getElementById("arena-mood");
  const quoteEl = document.getElementById("decree-quote");
  const moraleBar = document.getElementById("morale-bar");
  const moraleVal = document.getElementById("morale-val");
  const composureBar = document.getElementById("composure-bar");
  const composureVal = document.getElementById("composure-val");
  const nextBtn = document.getElementById("next-decree-btn");
  const copyBtn = document.getElementById("copy-decree-btn");
  const copyLabel = document.getElementById("copy-decree-label");

  let activeKey = "pump";
  let quoteIdx = 0;

  function renderScenario() {
    const s = SCENARIOS[activeKey];
    if (!s) return;
    if (moodEl) moodEl.textContent = s.mood;
    if (quoteEl) quoteEl.textContent = `"${s.quotes[quoteIdx % s.quotes.length]}"`;
    if (moraleBar) moraleBar.style.width = `${s.morale}%`;
    if (moraleVal) moraleVal.textContent = `${s.morale}%`;
    if (composureBar) composureBar.style.width = `${s.composure}%`;
    if (composureVal) composureVal.textContent = `${s.composure}%`;
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      activeKey = tab.dataset.scenario || "pump";
      quoteIdx = 0;
      renderScenario();
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      quoteIdx += 1;
      renderScenario();
    });
  }

  if (copyBtn && copyLabel && quoteEl) {
    copyBtn.addEventListener("click", async () => {
      const text = `${quoteEl.textContent} — $PEPIUS on Ethereum`;
      try {
        await navigator.clipboard.writeText(text);
        copyLabel.textContent = "Decree Copied";
        setTimeout(() => { copyLabel.textContent = "Copy Decree for X"; }, 1800);
      } catch (_) {
        copyLabel.textContent = "Ready";
      }
    });
  }

  // Colosseum Verdict widget
  let votes = 1420;
  const countEl = document.getElementById("verdict-count");
  const badgeEl = document.getElementById("verdict-badge");
  const readoutEl = document.getElementById("verdict-readout");
  const upBtn = document.getElementById("btn-thumb-up");
  const downBtn = document.getElementById("btn-thumb-down");

  if (upBtn) {
    upBtn.addEventListener("click", () => {
      votes += 1;
      if (countEl) countEl.textContent = `GLORY VOTES: ${votes.toLocaleString()}`;
      if (badgeEl) {
        badgeEl.textContent = "THUMBS UP // GLORY";
        badgeEl.style.color = "#F5C518";
      }
      if (readoutEl) readoutEl.textContent = "The Legion roars in unison. Another warrior pledges allegiance to Pepius Maximus.";
    });
  }
  if (downBtn) {
    downBtn.addEventListener("click", () => {
      if (badgeEl) {
        badgeEl.textContent = "PAPER HANDS BANISHED";
        badgeEl.style.color = "#ff6b81";
      }
      if (readoutEl) readoutEl.textContent = "Jeets escorted out of the Colosseum gates. The golden armor stands unbroken.";
    });
  }
}

function initArchiveAndModal() {
  const pills = document.querySelectorAll(".filter-pill");
  const cards = document.querySelectorAll(".archive-card");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      const filter = pill.dataset.filter || "all";
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.kind === filter;
        card.hidden = !match;
      });
    });
  });

  const modal = document.getElementById("media-modal");
  const backdrop = document.getElementById("modal-backdrop");
  const closeBtn = document.getElementById("modal-close");
  const stage = document.getElementById("modal-stage");
  const titleEl = document.getElementById("modal-title");
  const tagEl = document.getElementById("modal-tag");
  const dlEl = document.getElementById("modal-download");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");
  const counterEl = document.getElementById("modal-counter");

  if (!modal || !stage) return;
  let currentIndex = 0;

  function renderModal(idx) {
    currentIndex = (idx + MEDIA_ITEMS.length) % MEDIA_ITEMS.length;
    const item = MEDIA_ITEMS[currentIndex];
    if (titleEl) titleEl.textContent = item.title;
    if (tagEl) tagEl.textContent = item.tag;
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${MEDIA_ITEMS.length}`;
    if (dlEl) {
      dlEl.href = item.src;
      dlEl.setAttribute("download", item.filename);
    }

    stage.innerHTML = "";
    if (item.type === "video") {
      const v = document.createElement("video");
      v.src = item.src;
      if (item.poster) v.poster = item.poster;
      v.controls = true;
      v.autoplay = true;
      v.loop = true;
      v.playsInline = true;
      stage.appendChild(v);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title;
      stage.appendChild(img);
    }
  }

  function openModal(idx) {
    renderModal(idx);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    stage.innerHTML = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-media]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.openMedia || 0);
      openModal(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);
  if (prevBtn) prevBtn.addEventListener("click", () => renderModal(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderModal(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(currentIndex - 1);
    if (e.key === "ArrowRight") renderModal(currentIndex + 1);
  });
}

function initReveals() {
  document.documentElement.classList.add("js-ready");
  const els = [...document.querySelectorAll(".reveal")];
  const revealInView = () => {
    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const r = el.getBoundingClientRect();
      if (r.top <= vh + 80) el.classList.add("is-visible");
    });
  };
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "80px 0px 80px 0px" }
  );
  els.forEach((el) => io.observe(el));
  window.addEventListener("scroll", revealInView, { passive: true });
  revealInView();
}

document.addEventListener("DOMContentLoaded", () => {
  wireConfig();
  initNav();
  initHeroVideo();
  initArena();
  initArchiveAndModal();
  initReveals();
});
