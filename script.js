/* ==========================================================================
   dumbgesh.github.io — Interactive Portfolio Behavior
   ========================================================================== */

(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast helper ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ---------- Hero: Social Pills & Bio Shuffle ---------- */
  const socialContainer = document.getElementById("hero-social-pills");
  if (socialContainer) {
    const resumeBtn = document.createElement(data.social.resumeUrl ? "a" : "button");
    resumeBtn.className = "social-pill social-pill--resume";
    if (data.social.resumeUrl) {
      resumeBtn.href = data.social.resumeUrl;
      resumeBtn.setAttribute("download", "");
      resumeBtn.innerHTML = `<span>Resume</span><span aria-hidden="true">&#8595;</span>`;
    } else {
      resumeBtn.type = "button";
      resumeBtn.innerHTML = `<span>Resume</span><span aria-hidden="true">&#8595;</span>`;
      resumeBtn.addEventListener("click", () => {
        showToast("Add resume.pdf and set social.resumeUrl in data.js");
      });
    }
    socialContainer.appendChild(resumeBtn);

    const items = [
      { label: "GitHub", href: data.social.github, external: true },
      { label: "LinkedIn", href: data.social.linkedin, external: true },
      { label: "Instagram", href: data.social.instagram, external: true },
    ];

    items.forEach((item) => {
      const a = document.createElement("a");
      a.className = "social-pill";
      a.href = item.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `<span>${item.label}</span><span aria-hidden="true">&#8599;</span>`;
      socialContainer.appendChild(a);
    });

    const emailBtn = document.createElement(data.social.email ? "a" : "button");
    emailBtn.className = "social-pill";
    if (data.social.email) {
      emailBtn.href = `mailto:${data.social.email}`;
      emailBtn.innerHTML = `<span>Email</span><span aria-hidden="true">&#9993;</span>`;
    } else {
      emailBtn.type = "button";
      emailBtn.innerHTML = `<span>Email</span><span aria-hidden="true">&#9993;</span>`;
      emailBtn.addEventListener("click", () => {
        showToast("Set your email address in data.js → social.email");
      });
    }
    socialContainer.appendChild(emailBtn);
  }

  const bioBtn = document.getElementById("bio-shuffle-btn");
  const bioText = document.getElementById("bio-chip-text");
  let bioIdx = 0;

  if (bioBtn && bioText && Array.isArray(data.profile.bioChips)) {
    bioText.textContent = data.profile.bioChips[0];
    bioBtn.addEventListener("click", () => {
      const len = data.profile.bioChips.length;
      if (len <= 1) return;
      let nextIdx = Math.floor(Math.random() * len);
      if (nextIdx === bioIdx) {
        nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (len - 1))) % len;
      }
      bioIdx = nextIdx;
      bioText.textContent = data.profile.bioChips[bioIdx];
    });
  }

  /* ---------- Pinned Yellow Sticky Note (Non-draggable) ---------- */
  const stickyTextEl = document.getElementById("sticky-note-text");
  const stickyCycleBtn = document.getElementById("sticky-cycle-btn");
  let activeStickyNotes = Array.isArray(data.profile.stickyNotes)
    ? data.profile.stickyNotes.slice()
    : [];
  let stickyIdx = 0;

  if (stickyTextEl && activeStickyNotes.length > 0) {
    stickyTextEl.textContent = activeStickyNotes[0];
  }

  if (stickyCycleBtn && stickyTextEl) {
    stickyCycleBtn.addEventListener("click", () => {
      if (activeStickyNotes.length === 0) return;
      stickyIdx = (stickyIdx + 1) % activeStickyNotes.length;
      stickyTextEl.textContent = activeStickyNotes[stickyIdx];
    });
  }

  function parseGistNotes(rawText) {
    const trimmed = rawText.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((n) => String(n).trim()).filter(Boolean);
        }
      } catch {
        // Fall through to plain-text line parsing
      }
    }
    return trimmed
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-*]\s+/, "").trim())
      .filter((line) => line && !line.startsWith("#"));
  }

  async function loadGistStickyNotes() {
    const gistUrl = (data.profile.gistUrl || "").trim();
    if (!gistUrl) return;

    try {
      const gistPageMatch = gistUrl.match(
        /^https?:\/\/gist\.github\.com\/[^/]+\/([a-f0-9]+)/i
      );

      let rawContent = "";
      if (gistPageMatch) {
        const res = await fetch(`https://api.github.com/gists/${gistPageMatch[1]}`);
        if (!res.ok) return;
        const payload = await res.json();
        const files = payload && payload.files ? Object.values(payload.files) : [];
        if (files.length > 0 && files[0] && typeof files[0].content === "string") {
          rawContent = files[0].content;
        }
      } else {
        const res = await fetch(gistUrl);
        if (!res.ok) return;
        rawContent = await res.text();
      }

      const fetchedNotes = parseGistNotes(rawContent);
      if (fetchedNotes.length > 0) {
        activeStickyNotes = fetchedNotes;
        stickyIdx = 0;
        if (stickyTextEl) {
          stickyTextEl.textContent = activeStickyNotes[0];
        }
      }
    } catch {
      // Silently keep local data.js stickyNotes fallback
    }
  }

  loadGistStickyNotes();

  /* ---------- Portrait Photo & Now Playing Bar ---------- */
  const portraitImg = document.getElementById("hero-portrait-img");
  const portraitCaption = document.getElementById("hero-portrait-caption");
  if (portraitImg && data.profile.portrait) {
    portraitImg.src = data.profile.portrait.src;
    portraitImg.alt = data.profile.portrait.alt;
  }
  if (portraitCaption && data.profile.portrait) {
    portraitCaption.textContent = data.profile.portrait.caption;
  }

  const npBarEl = document.getElementById("now-playing-bar");
  const npDiscEl = document.getElementById("np-disc");
  const npDiscCoreEl = document.getElementById("np-disc-core");
  const npAlbumArtEl = document.getElementById("np-album-art");
  const npLabelTextEl = document.getElementById("np-label-text");
  const npTrackEl = document.getElementById("np-track");
  const npArtistEl = document.getElementById("np-artist");
  const npPlayBtn = document.getElementById("np-play-btn");
  const npNextBtn = document.getElementById("np-next-btn");
  const tracks = Array.isArray(data.profile.tracks) ? data.profile.tracks : [];
  let trackIdx = 0;
  let isLiveSpotify = false;
  let currentTrackMeta = { title: "", artist: "", trackUrl: "", isPlaying: false };
  let audioEl = null;
  let isAudioPlaying = false;
  const previewCache = new Map();

  function syncEqState() {
    const active = isAudioPlaying || currentTrackMeta.isPlaying;
    npBarEl?.classList.toggle("is-paused", !active);
    if (npPlayBtn) {
      npPlayBtn.classList.toggle("is-playing", isAudioPlaying);
      npPlayBtn.innerHTML = isAudioPlaying ? "&#10074;&#10074;" : "&#9654;";
      npPlayBtn.setAttribute(
        "aria-label",
        isAudioPlaying ? "Pause audio preview" : "Play 30-second audio preview"
      );
    }
  }

  function stopAudio() {
    if (audioEl) {
      audioEl.pause();
      audioEl = null;
    }
    isAudioPlaying = false;
    syncEqState();
  }

  async function lookupPreviewUrl(title, artist) {
    const key = `${title}::${artist}`;
    if (previewCache.has(key)) return previewCache.get(key);
    try {
      const q = encodeURIComponent(`${title} ${artist}`.trim());
      const res = await fetch(
        `https://itunes.apple.com/search?term=${q}&media=music&entity=song&limit=1`
      );
      if (!res.ok) return "";
      const json = await res.json();
      const url = json?.results?.[0]?.previewUrl || "";
      previewCache.set(key, url);
      return url;
    } catch {
      return "";
    }
  }

  function renderLocalTrack() {
    if (!npTrackEl || tracks.length === 0) return;
    const t = tracks[trackIdx];
    currentTrackMeta = { title: t.title, artist: t.artist, trackUrl: "", isPlaying: true };
    npTrackEl.textContent = t.title;
    if (npArtistEl) npArtistEl.textContent = t.artist;
    npTrackEl.removeAttribute("href");
    npTrackEl.removeAttribute("target");
    npTrackEl.removeAttribute("rel");
    if (npLabelTextEl) npLabelTextEl.textContent = "CURRENTLY SPINNING";
    npDiscEl?.classList.remove("has-art");
    if (npAlbumArtEl) npAlbumArtEl.hidden = true;
    if (npDiscCoreEl) npDiscCoreEl.hidden = false;
    if (npPlayBtn) npPlayBtn.hidden = false;
    syncEqState();
  }

  function renderSpotifyTrack(payload) {
    if (!npTrackEl || !payload || !payload.title) return false;
    const changed =
      payload.title !== currentTrackMeta.title ||
      payload.artist !== currentTrackMeta.artist;
    if (changed && isAudioPlaying) {
      stopAudio();
    }

    isLiveSpotify = true;
    currentTrackMeta = {
      title: payload.title,
      artist: payload.artist || "",
      trackUrl: payload.trackUrl || "",
      isPlaying: Boolean(payload.isPlaying),
    };

    npTrackEl.textContent = payload.title;
    if (npArtistEl) npArtistEl.textContent = payload.artist || "";

    if (payload.trackUrl) {
      npTrackEl.href = payload.trackUrl;
      npTrackEl.target = "_blank";
      npTrackEl.rel = "noopener noreferrer";
    } else {
      npTrackEl.removeAttribute("href");
    }

    if (npLabelTextEl) {
      npLabelTextEl.textContent = payload.isPlaying
        ? "CURRENTLY SPINNING"
        : "LAST PLAYED";
    }

    if (payload.albumArt && npAlbumArtEl && npDiscEl && npDiscCoreEl) {
      npAlbumArtEl.src = payload.albumArt;
      npAlbumArtEl.alt = `${payload.title} album art`;
      npAlbumArtEl.hidden = false;
      npDiscCoreEl.hidden = true;
      npDiscEl.classList.add("has-art");
    }

    if (npPlayBtn) npPlayBtn.hidden = false;
    if (npNextBtn) npNextBtn.hidden = true;
    syncEqState();
    return true;
  }

  if (npPlayBtn) {
    npPlayBtn.addEventListener("click", async () => {
      if (isAudioPlaying) {
        stopAudio();
        return;
      }
      const { title, artist, trackUrl } = currentTrackMeta;
      if (!title) return;

      npPlayBtn.disabled = true;
      const previewUrl = await lookupPreviewUrl(title, artist);
      npPlayBtn.disabled = false;

      if (!previewUrl) {
        if (trackUrl) {
          window.open(trackUrl, "_blank", "noopener,noreferrer");
        } else {
          showToast("Preview unavailable for this track");
        }
        return;
      }

      stopAudio();
      audioEl = new Audio(previewUrl);
      audioEl.volume = 0.7;
      audioEl.addEventListener("ended", () => {
        isAudioPlaying = false;
        syncEqState();
      });
      try {
        await audioEl.play();
        isAudioPlaying = true;
        syncEqState();
      } catch {
        showToast("Click again to allow audio playback");
      }
    });
  }

  async function fetchLiveSpotify() {
    const endpoint = (data.profile.spotifyEndpoint || "").trim();
    if (!endpoint) return;
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      if (!res.ok) throw new Error("Spotify endpoint error");
      const payload = await res.json();
      if (!renderSpotifyTrack(payload) && !isLiveSpotify) {
        renderLocalTrack();
      }
    } catch {
      if (!isLiveSpotify) renderLocalTrack();
    }
  }

  renderLocalTrack();
  fetchLiveSpotify();
  if ((data.profile.spotifyEndpoint || "").trim()) {
    window.setInterval(fetchLiveSpotify, 30000);
  }

  if (npNextBtn && tracks.length > 0) {
    npNextBtn.addEventListener("click", () => {
      trackIdx = (trackIdx + 1) % tracks.length;
      renderLocalTrack();
    });
  }

  /* ---------- 02 / EXPERIMENTS Bento Grid ---------- */
  const projectsGrid = document.getElementById("projects-bento");
  if (projectsGrid && Array.isArray(data.projects)) {
    data.projects.forEach((proj) => {
      const card = document.createElement("article");
      card.className = proj.featured
        ? "project-card project-card--featured"
        : "project-card";

      const stackHtml = proj.stack
        .map((tech) => `<span class="stack-tag">${tech}</span>`)
        .join("");

      const liveLinkHtml = proj.liveUrl
        ? `<a class="project-link" href="${proj.liveUrl}" target="_blank" rel="noopener noreferrer">${proj.liveLabel || "Live"} &#8599;</a>`
        : "";

      card.innerHTML = `
        <div>
          <div class="project-top">
            <span class="project-num">${proj.number}</span>
            <span class="margin-note">${proj.marginNote}</span>
          </div>
          <h3 class="project-title">${proj.name}</h3>
          <p class="project-desc">${proj.summary}</p>
        </div>
        <div class="project-bottom">
          <div class="stack-tags">${stackHtml}</div>
          <div class="project-links">
            ${liveLinkHtml}
            <a class="project-link" href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>
          </div>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    const moreTile = document.createElement("article");
    moreTile.className = "project-card project-card--more";
    moreTile.innerHTML = `
      <div>
        <span class="project-num">06+</span>
        <h3 class="more-title">More chaos &amp; experiments on GitHub &rarr;</h3>
        <p class="more-sub">
          Browse the rest of my public repositories, unfinished labs, and learning notebooks.
        </p>
        <a class="project-link" href="${data.social.githubRepos}" target="_blank" rel="noopener noreferrer">
          github.com/dumbgesh?tab=repositories &#8599;
        </a>
      </div>
    `;
    projectsGrid.appendChild(moreTile);
  }

  /* ---------- 03 / THE PLOT SO FAR (Timeline) ---------- */
  const timelineList = document.getElementById("timeline-list");
  const timelineFooterNote = document.getElementById("timeline-footer-note");
  const timelineWrap = document.getElementById("timeline-wrap");
  const timelineSpineFill = document.getElementById("timeline-spine-fill");
  const timelineOrderBtn = document.getElementById("timeline-order-toggle");
  const timelineOrderLabel = document.getElementById("timeline-order-label");
  let isOldestFirst = false;

  if (timelineList && data.timeline && Array.isArray(data.timeline.entries)) {
    data.timeline.entries.forEach((entry) => {
      const li = document.createElement("li");
      li.className = "timeline-item";

      const badgeHtml = entry.badge
        ? `<span class="timeline-badge">${entry.badge}</span>`
        : "";
      const subtitleHtml = entry.subtitle
        ? `<p class="timeline-subtitle">${entry.subtitle}</p>`
        : "";

      li.innerHTML = `
        <span class="timeline-node ${entry.active ? "timeline-node--active" : ""}" aria-hidden="true"></span>
        <article class="timeline-card">
          <div class="timeline-top">
            <span class="timeline-period">${entry.period}</span>
            ${badgeHtml}
          </div>
          <h3 class="timeline-title">${entry.title}</h3>
          ${subtitleHtml}
          <p class="timeline-copy">${entry.copy}</p>
        </article>
      `;
      timelineList.appendChild(li);
    });

    if (timelineFooterNote && data.timeline.footerNote) {
      timelineFooterNote.textContent = data.timeline.footerNote;
    }

    if (timelineOrderBtn && timelineOrderLabel) {
      timelineOrderBtn.addEventListener("click", () => {
        const items = Array.from(timelineList.children);
        const firstRects = new Map(
          items.map((el) => [el, el.getBoundingClientRect().top])
        );

        isOldestFirst = !isOldestFirst;
        timelineOrderBtn.setAttribute("aria-pressed", String(isOldestFirst));
        timelineOrderBtn.classList.toggle("is-reversed", isOldestFirst);
        timelineOrderLabel.innerHTML = isOldestFirst
          ? "oldest &rarr; newest"
          : "newest &rarr; oldest";

        const reversed = items.slice().reverse();
        reversed.forEach((el) => timelineList.appendChild(el));

        if (prefersReducedMotion()) return;

        reversed.forEach((el, idx) => {
          const lastTop = el.getBoundingClientRect().top;
          const deltaY = (firstRects.get(el) ?? lastTop) - lastTop;
          const tilt = idx % 2 === 0 ? -0.9 : 0.9;

          el.style.transition = "none";
          el.style.transform = `translate3d(0, ${deltaY}px, 0) rotate(${tilt}deg)`;
          el.style.opacity = "0.7";
        });

        // Force reflow so the browser registers the inverted starting position
        void timelineList.offsetHeight;

        window.requestAnimationFrame(() => {
          reversed.forEach((el, idx) => {
            el.style.transition = `transform 480ms cubic-bezier(0.22, 1.15, 0.36, 1) ${idx * 32}ms, opacity 320ms ease ${idx * 32}ms`;
            el.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
            el.style.opacity = "1";
          });
        });
      });
    }
  }

  if (timelineWrap && timelineSpineFill) {
    const updateSpineFill = () => {
      if (prefersReducedMotion()) {
        timelineSpineFill.style.height = "100%";
        return;
      }
      const rect = timelineWrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const progress = (vh * 0.72 - rect.top) / Math.max(rect.height, 1);
      const clamped = Math.max(0.08, Math.min(1, progress));
      timelineSpineFill.style.height = `${Math.round(clamped * 100)}%`;
    };

    updateSpineFill();
    window.addEventListener("scroll", updateSpineFill, { passive: true });
    window.addEventListener("resize", updateSpineFill, { passive: true });
  }

  /* ---------- 04 / THE TOOLKIT (Interactive Skills + Proof-of-Work) ---------- */
  const toolkitTabsEl = document.getElementById("toolkit-tabs");
  const toolkitChipsEl = document.getElementById("toolkit-chips");
  const randomizeBtn = document.getElementById("toolkit-randomize-btn");
  const inspectorKicker = document.getElementById("inspector-kicker");
  const inspectorCategory = document.getElementById("inspector-category");
  const inspectorTitle = document.getElementById("inspector-title");
  const inspectorProof = document.getElementById("inspector-proof");
  const inspectorLink = document.getElementById("inspector-link");

  if (toolkitTabsEl && toolkitChipsEl && data.toolkit) {
    let activeCategory = "All";
    let selectedSkillName = data.toolkit.skills[0]?.name || "";

    function showSkillProof(skill) {
      if (!skill) return;
      selectedSkillName = skill.name;
      if (inspectorKicker) inspectorKicker.textContent = "proof-of-work";
      if (inspectorCategory) inspectorCategory.textContent = skill.category;
      if (inspectorTitle) inspectorTitle.textContent = skill.name;
      if (inspectorProof) inspectorProof.textContent = skill.proof;
      if (inspectorLink) {
        inspectorLink.textContent = `${skill.linkLabel} ${skill.href.startsWith("http") ? "↗" : "→"}`;
        inspectorLink.href = skill.href;
        if (skill.href.startsWith("http")) {
          inspectorLink.target = "_blank";
          inspectorLink.rel = "noopener noreferrer";
        } else {
          inspectorLink.removeAttribute("target");
          inspectorLink.removeAttribute("rel");
        }
        inspectorLink.hidden = false;
      }

      toolkitChipsEl.querySelectorAll(".skill-chip").forEach((btn) => {
        btn.classList.toggle(
          "is-selected",
          btn.getAttribute("data-skill") === selectedSkillName
        );
      });
    }

    function renderToolkitChips() {
      toolkitChipsEl.innerHTML = "";
      const filtered =
        activeCategory === "All"
          ? data.toolkit.skills
          : data.toolkit.skills.filter((s) => s.category === activeCategory);

      filtered.forEach((skill, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "skill-chip";
        if (skill.name === selectedSkillName) btn.classList.add("is-selected");
        btn.setAttribute("data-skill", skill.name);
        btn.style.animationDelay = `${Math.min(idx * 14, 180)}ms`;

        const dotHtml = skill.dailyDriver
          ? `<span class="skill-chip-dot" title="Daily driver" aria-hidden="true"></span>`
          : "";
        btn.innerHTML = `${dotHtml}<span>${skill.name}</span>`;
        btn.addEventListener("click", () => showSkillProof(skill));
        toolkitChipsEl.appendChild(btn);
      });
    }

    data.toolkit.categories.forEach((cat) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = `toolkit-tab ${cat === activeCategory ? "is-active" : ""}`;
      tab.setAttribute("aria-selected", String(cat === activeCategory));
      tab.textContent = cat;
      tab.addEventListener("click", () => {
        activeCategory = cat;
        toolkitTabsEl.querySelectorAll(".toolkit-tab").forEach((t) => {
          const isMatch = t.textContent === cat;
          t.classList.toggle("is-active", isMatch);
          t.setAttribute("aria-selected", String(isMatch));
        });
        renderToolkitChips();
      });
      toolkitTabsEl.appendChild(tab);
    });

    if (randomizeBtn) {
      let lastComboIdx = -1;
      randomizeBtn.addEventListener("click", () => {
        const combos = data.toolkit.logicalCombos || [];
        if (combos.length === 0) return;

        let nextIdx = Math.floor(Math.random() * combos.length);
        if (combos.length > 1 && nextIdx === lastComboIdx) {
          nextIdx = (nextIdx + 1) % combos.length;
        }
        lastComboIdx = nextIdx;
        const combo = combos[nextIdx];

        if (inspectorKicker) inspectorKicker.textContent = "combo idea";
        if (inspectorCategory) inspectorCategory.textContent = "3-skill stack";
        if (inspectorTitle) {
          inspectorTitle.textContent = combo.skills.join(" + ");
        }
        if (inspectorProof) inspectorProof.textContent = combo.idea;
        if (inspectorLink) inspectorLink.hidden = true;

        toolkitChipsEl.querySelectorAll(".skill-chip").forEach((btn) => {
          const name = btn.getAttribute("data-skill");
          btn.classList.toggle("is-selected", combo.skills.includes(name));
        });
      });
    }

    renderToolkitChips();
    const defaultSkill =
      data.toolkit.skills.find((s) => s.name === "FastAPI") ||
      data.toolkit.skills[0];
    showSkillProof(defaultSkill);
  }

  /* ---------- 05 / BEYOND THE CODE ---------- */
  const beyondSectionEl = document.getElementById("beyond");
  const beyondIntroEl = document.getElementById("beyond-intro");
  const beyondGridEl = document.getElementById("beyond-grid");
  const beyondFooterNoteEl = document.getElementById("beyond-footer-note");
  const beyondEnabled = data.beyond && data.beyond.enabled !== false;

  if (!beyondEnabled) {
    if (beyondSectionEl) beyondSectionEl.hidden = true;
    document.querySelectorAll('a[href="#beyond"]').forEach((link) => {
      link.hidden = true;
      if (link.parentElement?.tagName === "LI") {
        link.parentElement.hidden = true;
      }
    });
    const findsNum = document.querySelector("#finds .section-num");
    const connectNum = document.querySelector("#connect .section-num");
    if (findsNum) findsNum.textContent = "05 / THE RABBIT HOLE";
    if (connectNum) connectNum.textContent = "06 / SLIDE INTO MY INBOX";
  }

  if (beyondEnabled && beyondGridEl && data.beyond) {
    if (beyondIntroEl) beyondIntroEl.textContent = data.beyond.intro;
    if (beyondFooterNoteEl) {
      beyondFooterNoteEl.textContent = data.beyond.footerNote;
    }

    data.beyond.cards.forEach((card) => {
      const a = document.createElement("a");
      a.className = "beyond-card";
      a.href = card.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      let visualHtml = "";
      if (card.visual === "stickers" && Array.isArray(card.stickers)) {
        visualHtml = `
          <div class="beyond-visual" aria-hidden="true">
            <div class="mini-stickers">
              ${card.stickers.map((s) => `<span class="mini-sticker">${s}</span>`).join("")}
            </div>
          </div>
        `;
      } else if (card.visual === "draft") {
        visualHtml = `
          <div class="beyond-visual" aria-hidden="true">
            <div class="mini-draft">
              <span>${card.draftLine}</span><span class="draft-cursor">|</span>
            </div>
          </div>
        `;
      } else if (card.visual === "polaroids") {
        const frames = Array.isArray(card.polaroids) ? card.polaroids : [];
        visualHtml = `
          <div class="beyond-visual" aria-hidden="true">
            <div class="mini-polaroids">
              ${frames
                .map(
                  (p, idx) =>
                    `<span class="polaroid-frame polaroid-frame--${idx + 1}"><img src="${p.src}" alt="${p.alt}" loading="lazy" /></span>`
                )
                .join("")}
            </div>
          </div>
        `;
      }

      a.innerHTML = `
        <div>
          <div class="beyond-card-top">
            <span class="beyond-tag">
              <span class="beyond-tag-dot" aria-hidden="true"></span>
              <span>${card.tag}</span>
            </span>
            <span class="beyond-arrow" aria-hidden="true">&#8599;</span>
          </div>
          <h3 class="beyond-card-title">${card.title}</h3>
          <p class="beyond-card-copy">${card.copy}</p>
          ${visualHtml}
        </div>
        <span class="beyond-cta">${card.cta} &rarr;</span>
      `;
      beyondGridEl.appendChild(a);
    });
  }

  /* ---------- 06 / THE RABBIT HOLE ---------- */
  const findsSectionEl = document.getElementById("finds");
  const findsSubtitleEl = document.getElementById("finds-subtitle");
  const findsTabsEl = document.getElementById("finds-tabs");
  const findsGridEl = document.getElementById("finds-grid");
  const findsFooterNoteEl = document.getElementById("finds-footer-note");
  const findsSurpriseBtn = document.getElementById("finds-surprise-btn");
  const lightboxEl = document.getElementById("finds-lightbox");
  const lightboxCloseBtn = document.getElementById("finds-lightbox-close");
  const lightboxImg = document.getElementById("finds-lightbox-img");
  const lightboxTitle = document.getElementById("finds-lightbox-title");
  const lightboxNote = document.getElementById("finds-lightbox-note");
  const lightboxTag = document.getElementById("finds-lightbox-tag");
  const findsEnabled = data.rabbitHole && data.rabbitHole.enabled !== false;

  if (!findsEnabled) {
    if (findsSectionEl) findsSectionEl.hidden = true;
    document.querySelectorAll('a[href="#finds"]').forEach((link) => {
      link.hidden = true;
      if (link.parentElement?.tagName === "LI") {
        link.parentElement.hidden = true;
      }
    });
  }

  // Keep visible section numbers sequential regardless of feature flags
  let nextSectionNum = 5;
  const padNum = (n) => String(n).padStart(2, "0");
  const beyondNumEl = document.querySelector("#beyond .section-num");
  const findsNumEl = document.querySelector("#finds .section-num");
  const connectNumEl = document.querySelector("#connect .section-num");
  const beyondSecNum = beyondEnabled ? padNum(nextSectionNum++) : null;
  const findsSecNum = findsEnabled ? padNum(nextSectionNum++) : null;
  const connectSecNum = padNum(nextSectionNum);
  if (beyondNumEl && beyondSecNum) beyondNumEl.textContent = `${beyondSecNum} / BEYOND THE CODE`;
  if (findsNumEl && findsSecNum) findsNumEl.textContent = `${findsSecNum} / THE RABBIT HOLE`;
  if (connectNumEl) connectNumEl.textContent = `${connectSecNum} / SLIDE INTO MY INBOX`;

  function closeFindsLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
  }

  function openFindsLightbox(item) {
    if (!lightboxEl || !item) return;
    if (lightboxImg) {
      lightboxImg.src = item.image;
      lightboxImg.alt = item.title;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxNote) lightboxNote.textContent = item.note;
    if (lightboxTag) {
      lightboxTag.textContent = `${item.tag || "Photo"} · ${item.date || ""}`;
    }
    lightboxEl.hidden = false;
    lightboxCloseBtn?.focus();
  }

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeFindsLightbox);
  }
  if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeFindsLightbox();
    });
  }

  if (findsGridEl && findsTabsEl && Array.isArray(data.coolStuffItems)) {
    let activeFindCategory = "All";

    if (findsSubtitleEl && data.rabbitHole?.subtitle) {
      findsSubtitleEl.textContent = data.rabbitHole.subtitle;
    }
    if (findsFooterNoteEl && data.rabbitHole?.footerNote) {
      findsFooterNoteEl.textContent = data.rabbitHole.footerNote;
    }

    function matchesCategory(itemType, categoryLabel) {
      if (categoryLabel === "All") return true;
      const map = {
        Projects: "project",
        Websites: "website",
        Articles: "article",
        Pictures: "picture",
        Quotes: "quote",
      };
      return itemType === (map[categoryLabel] || categoryLabel.toLowerCase());
    }

    const TYPE_LABELS = {
      project: "PROJECT",
      website: "SITE",
      article: "ARTICLE",
      picture: "PICTURE",
      quote: "QUOTE",
    };

    function renderFindsGrid(highlightId = "") {
      findsGridEl.innerHTML = "";
      const filtered = data.coolStuffItems.filter((item) =>
        matchesCategory(item.type, activeFindCategory)
      );

      filtered.forEach((item, idx) => {
        const hasImage = Boolean(item.image);
        const hasUrl = Boolean(item.url);
        const isClickable = hasImage || hasUrl;
        const el = document.createElement(
          hasImage ? "button" : hasUrl ? "a" : "article"
        );

        if (hasImage) {
          el.type = "button";
        } else if (hasUrl) {
          el.href = item.url;
          if (item.url !== "#") {
            el.target = "_blank";
            el.rel = "noopener noreferrer";
          } else {
            el.addEventListener("click", (e) => {
              e.preventDefault();
              showToast("Swap this placeholder URL in data.js → coolStuffItems");
            });
          }
        }

        el.className = isClickable ? "find-card" : "find-card find-card--static";
        if (item.id === highlightId) el.classList.add("is-highlighted");
        el.setAttribute("data-find-id", item.id);
        el.style.animationDelay = `${Math.min(idx * 25, 160)}ms`;

        const typeLabel = TYPE_LABELS[item.type] || item.type.toUpperCase();
        const secondaryTagHtml = item.tag
          ? `<span class="find-secondary-tag">${item.tag}</span>`
          : "";
        const topRightHtml = hasUrl
          ? `<span class="find-arrow" aria-hidden="true">&#8599;</span>`
          : `<span class="find-top-date">${item.date || ""}</span>`;

        const titleClass =
          item.type === "quote" ? "find-title find-title--quote" : "find-title";
        const titleText =
          item.type === "quote" ? `&ldquo;${item.title}&rdquo;` : item.title;

        const thumbHtml = hasImage
          ? `<div class="find-photo-frame"><img src="${item.image}" alt="${item.title}" loading="lazy" /></div>`
          : "";

        const noteHtml = item.note ? `<p class="find-note">${item.note}</p>` : "";

        const metaLeft = item.author
          ? `by ${item.author}`
          : item.date || "";
        const ctaHtml = hasImage
          ? `<span class="find-cta-link">View &rarr;</span>`
          : hasUrl
            ? `<span class="find-cta-link">Open &#8599;</span>`
            : "";

        el.innerHTML = `
          <div class="find-card-body">
            <div class="find-card-top">
              <div class="find-tags-left">
                <span class="find-type-badge">
                  <span class="find-type-dot" aria-hidden="true"></span>
                  <span>${typeLabel}</span>
                </span>
                ${secondaryTagHtml}
              </div>
              ${topRightHtml}
            </div>
            <h3 class="${titleClass}">${titleText}</h3>
            ${thumbHtml}
            ${noteHtml}
          </div>
          <div class="find-meta-row">
            <span class="find-meta-left">${metaLeft}</span>
            ${ctaHtml}
          </div>
        `;

        if (hasImage) {
          el.addEventListener("click", () => openFindsLightbox(item));
        }

        findsGridEl.appendChild(el);
      });
    }

    (data.rabbitHole?.categories || []).forEach((cat) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.role = "tab";
      tab.className = `finds-tab ${cat === activeFindCategory ? "is-active" : ""}`;
      tab.setAttribute("aria-selected", String(cat === activeFindCategory));
      tab.textContent = cat;
      tab.addEventListener("click", () => {
        activeFindCategory = cat;
        findsTabsEl.querySelectorAll(".finds-tab").forEach((t) => {
          const isMatch = t.textContent === cat;
          t.classList.toggle("is-active", isMatch);
          t.setAttribute("aria-selected", String(isMatch));
        });
        renderFindsGrid();
      });
      findsTabsEl.appendChild(tab);
    });

    if (findsSurpriseBtn) {
      let lastSurpriseId = "";
      findsSurpriseBtn.addEventListener("click", () => {
        const items = data.coolStuffItems;
        if (!items || items.length === 0) return;
        let pick = items[Math.floor(Math.random() * items.length)];
        if (items.length > 1 && pick.id === lastSurpriseId) {
          const idx = items.findIndex((i) => i.id === pick.id);
          pick = items[(idx + 1) % items.length];
        }
        lastSurpriseId = pick.id;

        activeFindCategory = "All";
        findsTabsEl.querySelectorAll(".finds-tab").forEach((t) => {
          const isMatch = t.textContent === "All";
          t.classList.toggle("is-active", isMatch);
          t.setAttribute("aria-selected", String(isMatch));
        });
        renderFindsGrid(pick.id);

        if (pick.type === "picture") {
          openFindsLightbox(pick);
        } else {
          const target = findsGridEl.querySelector(`[data-find-id="${pick.id}"]`);
          target?.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
            block: "center",
          });
        }
      });
    }

    renderFindsGrid();
  }

  /* ---------- 07 / SLIDE INTO MY INBOX & FOOTER ---------- */
  const inboxClockEl = document.getElementById("inbox-clock");
  if (inboxClockEl) {
    const updateIstClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        inboxClockEl.textContent = `${data.inbox?.location || "Mumbai, IN"} · ${formatted} IST`;
      } catch {
        inboxClockEl.textContent = `${data.inbox?.location || "Mumbai, IN"} · IST`;
      }
    };
    updateIstClock();
    window.setInterval(updateIstClock, 15000);
  }

  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailText = document.getElementById("copy-email-text");
  const copyEmailDot = document.getElementById("copy-email-dot");
  const copyEmailIcon = document.getElementById("copy-email-icon");
  let copyResetTimer = null;

  if (copyEmailBtn && copyEmailText && data.social.email) {
    const originalEmail = data.social.email;
    copyEmailText.textContent = originalEmail;

    copyEmailBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(originalEmail);
        } else {
          const tmp = document.createElement("textarea");
          tmp.value = originalEmail;
          tmp.style.position = "fixed";
          tmp.style.opacity = "0";
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }

        copyEmailBtn.classList.add("is-copied");
        if (copyEmailDot) copyEmailDot.hidden = false;
        if (copyEmailIcon) copyEmailIcon.hidden = true;
        copyEmailText.textContent =
          data.inbox?.copiedText || "Copied! No spam, I promise.";

        window.clearTimeout(copyResetTimer);
        copyResetTimer = window.setTimeout(() => {
          copyEmailBtn.classList.remove("is-copied");
          if (copyEmailDot) copyEmailDot.hidden = true;
          if (copyEmailIcon) copyEmailIcon.hidden = false;
          copyEmailText.textContent = originalEmail;
        }, 2000);
      } catch {
        showToast(originalEmail);
      }
    });
  }

  const subjectChipsEl = document.getElementById("subject-chips");
  if (subjectChipsEl && data.inbox && Array.isArray(data.inbox.subjects)) {
    data.inbox.subjects.forEach((item) => {
      const a = document.createElement("a");
      a.className = "subject-chip";
      const mailto = `mailto:${data.social.email}?subject=${encodeURIComponent(item.subject)}`;
      a.href = mailto;
      a.innerHTML = `<span aria-hidden="true">${item.emoji}</span><span>"${item.label}"</span>`;
      subjectChipsEl.appendChild(a);
    });
  }

  const footerCopyEl = document.getElementById("footer-copy");
  if (footerCopyEl && data.footer?.copyright) {
    footerCopyEl.textContent = data.footer.copyright;
  }

  const signoffEl = document.getElementById("footer-signoff");
  if (signoffEl && data.footer?.signoff) {
    signoffEl.textContent = data.footer.signoff;
  }

  const footerLinks = document.getElementById("footer-links");
  if (footerLinks) {
    const links = [
      { label: "LinkedIn ↗", href: data.social.linkedin, external: true },
      { label: "GitHub ↗", href: data.social.github, external: true },
      { label: "Instagram ↗", href: data.social.instagram, external: true },
    ];
    if (data.social.resumeUrl) {
      links.push({
        label: "Resume ↓",
        href: data.social.resumeUrl,
        external: false,
        download: true,
      });
    }
    links.forEach((item) => {
      const a = document.createElement("a");
      a.className = "inbox-social-btn";
      a.href = item.href;
      if (item.download) {
        a.setAttribute("download", "");
      } else if (item.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.textContent = item.label;
      footerLinks.appendChild(a);
    });
  }

  /* ---------- Mobile Menu ---------- */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = !mobileMenu.hidden;
      mobileMenu.hidden = isOpen;
      mobileBtn.setAttribute("aria-expanded", String(!isOpen));
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Command Palette / Terminal ---------- */
  const cmdModal = document.getElementById("cmd-modal");
  const cmdTrigger = document.getElementById("cmd-trigger");
  const cmdClose = document.getElementById("cmd-close");
  const cmdInput = document.getElementById("cmd-input");
  const cmdQuickChips = document.getElementById("cmd-quick-chips");
  const cmdList = document.getElementById("cmd-list");
  const cmdOutput = document.getElementById("cmd-output");

  function printCmd(cmdEcho, text) {
    if (!cmdOutput) return;
    cmdOutput.textContent = `$ ${cmdEcho}\n${text}`;
    cmdOutput.hidden = false;
  }

  function jumpToSection(id) {
    closeCmd();
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  async function copyEmailAction(echo = "copy email") {
    const email = data.social.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      printCmd(echo, `✓ copied ${email}`);
    } catch {
      printCmd(echo, `→ ${email}`);
    }
  }

  const commands = [
    {
      label: "whoami",
      meta: "cmd",
      quick: true,
      action: () => printCmd("whoami", data.easterEgg.whoami),
    },
    {
      label: "spotify",
      meta: "live",
      quick: true,
      action: () => {
        const state = currentTrackMeta.isPlaying ? "spinning" : "last played";
        printCmd(
          "spotify",
          `♫ ${state}: "${currentTrackMeta.title}" — ${currentTrackMeta.artist}`
        );
      },
    },
    {
      label: "combo",
      meta: "fun",
      quick: true,
      action: () => {
        const combos = data.toolkit?.logicalCombos || [];
        if (combos.length === 0) return;
        const pick = combos[Math.floor(Math.random() * combos.length)];
        printCmd("combo", `${pick.skills.join(" + ")}\n→ ${pick.idea}`);
      },
    },
    {
      label: "coffee",
      meta: "fun",
      quick: true,
      action: () =>
        printCmd("coffee", "☕ 2nd cup · shipping zero-build HTML like it's 2009."),
    },
    ...(findsEnabled
      ? [
          {
            label: "surprise",
            meta: "finds",
            quick: true,
            action: () => {
              closeCmd();
              findsSurpriseBtn?.click();
            },
          },
        ]
      : []),
    {
      label: "resume",
      meta: "pdf ↓",
      quick: true,
      action: () => {
        if (data.social.resumeUrl) {
          window.open(data.social.resumeUrl, "_blank", "noopener,noreferrer");
        }
      },
    },
    {
      label: "cat note.txt",
      meta: "cmd",
      action: () =>
        printCmd(
          "cat note.txt",
          `"${stickyTextEl?.textContent?.trim() || activeStickyNotes[0] || ""}"`
        ),
    },
    {
      label: "ping durgesh",
      meta: "fun",
      action: () =>
        printCmd("ping durgesh", "64 bytes from mumbai: status=awake · reply=fast-ish"),
    },
    {
      label: "flip coin",
      meta: "fun",
      action: () =>
        printCmd(
          "flip coin",
          Math.random() < 0.5 ? "🪙 heads — ship it." : "🪙 tails — refactor it first."
        ),
    },
    {
      label: "sudo hire durgesh",
      meta: "secret",
      action: () => copyEmailAction("sudo hire durgesh"),
    },
    {
      label: "ls",
      meta: "cmd",
      action: () => {
        const dirs = ["index/", "experiments/", "timeline/", "toolkit/"];
        if (beyondEnabled) dirs.push("beyond/");
        if (findsEnabled) dirs.push("finds/");
        dirs.push("inbox/");
        printCmd("ls", dirs.join("  "));
      },
    },
    {
      label: "help",
      meta: "cmd",
      action: () =>
        printCmd(
          "help",
          "whoami · spotify · combo · coffee · cat note.txt · ping durgesh · flip coin · ls · clear"
        ),
    },
    {
      label: "copy email",
      meta: "mail",
      action: () => copyEmailAction("copy email"),
    },
    {
      label: "01 / index",
      meta: "go ↑",
      action: () => jumpToSection("index"),
    },
    {
      label: "02 / experiments",
      meta: "go ↓",
      action: () => jumpToSection("experiments"),
    },
    {
      label: "03 / the plot so far",
      meta: "go ↓",
      action: () => jumpToSection("timeline"),
    },
    {
      label: "04 / the toolkit",
      meta: "go ↓",
      action: () => jumpToSection("toolkit"),
    },
    ...(beyondEnabled
      ? [
          {
            label: `${beyondSecNum} / beyond the code`,
            meta: "go ↓",
            action: () => jumpToSection("beyond"),
          },
        ]
      : []),
    ...(findsEnabled
      ? [
          {
            label: `${findsSecNum} / the rabbit hole`,
            meta: "go ↓",
            action: () => jumpToSection("finds"),
          },
        ]
      : []),
    {
      label: `${connectSecNum} / slide into my inbox`,
      meta: "go ↓",
      action: () => jumpToSection("connect"),
    },
    ...data.projects.map((p) => ({
      label: p.name,
      meta: "repo ↗",
      action: () => window.open(p.repoUrl, "_blank", "noopener,noreferrer"),
    })),
    {
      label: "github (@dumbgesh)",
      meta: "link ↗",
      action: () => window.open(data.social.github, "_blank", "noopener,noreferrer"),
    },
    {
      label: "linkedin (@dumbgesh)",
      meta: "link ↗",
      action: () => window.open(data.social.linkedin, "_blank", "noopener,noreferrer"),
    },
    {
      label: "instagram (@dumbgesh)",
      meta: "link ↗",
      action: () => window.open(data.social.instagram, "_blank", "noopener,noreferrer"),
    },
  ];

  if (cmdQuickChips) {
    commands
      .filter((c) => c.quick)
      .forEach((cmd) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "cmd-chip";
        chip.textContent = cmd.label;
        chip.addEventListener("click", cmd.action);
        cmdQuickChips.appendChild(chip);
      });
  }

  let filteredCommands = commands.slice();
  let activeCmdIdx = 0;

  function updateActiveCmdHighlight() {
    if (!cmdList) return;
    const buttons = cmdList.querySelectorAll(".cmd-item-btn");
    buttons.forEach((btn, idx) => {
      const isMatch = idx === activeCmdIdx;
      btn.classList.toggle("is-active", isMatch);
      if (isMatch) {
        btn.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function renderCommandList(filter = "") {
    if (!cmdList) return;
    const q = filter.trim().toLowerCase();
    const matches = commands.filter((c) => c.label.toLowerCase().includes(q));
    filteredCommands = q ? matches : matches.slice(0, 8);
    activeCmdIdx = 0;
    cmdList.innerHTML = "";
    filteredCommands.forEach((cmd, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item-btn ${idx === activeCmdIdx ? "is-active" : ""}`;
      btn.innerHTML = `<span class="cmd-item-name">${cmd.label}</span><span class="cmd-item-meta">${cmd.meta}</span>`;
      btn.addEventListener("click", cmd.action);
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  }

  const CMD_PLACEHOLDERS = [
    'try "whoami", "coffee", or "flip coin"...',
    'try "spotify", "combo", or "ping durgesh"...',
    'type a command or jump to any section...',
  ];

  function openCmd() {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    if (cmdOutput) cmdOutput.hidden = true;
    if (cmdInput) {
      cmdInput.value = "";
      cmdInput.placeholder =
        CMD_PLACEHOLDERS[Math.floor(Math.random() * CMD_PLACEHOLDERS.length)];
      renderCommandList("");
      cmdInput.focus();
    }
  }

  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.hidden = true;
    cmdTrigger?.focus();
  }

  cmdTrigger?.addEventListener("click", openCmd);
  cmdClose?.addEventListener("click", closeCmd);
  cmdModal?.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmd();
  });
  cmdInput?.addEventListener("input", (e) => {
    renderCommandList(e.target.value);
  });

  cmdInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        activeCmdIdx = (activeCmdIdx + 1) % filteredCommands.length;
        updateActiveCmdHighlight();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        activeCmdIdx =
          (activeCmdIdx - 1 + filteredCommands.length) % filteredCommands.length;
        updateActiveCmdHighlight();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      const raw = cmdInput.value.trim().toLowerCase();
      if (raw === "clear") {
        if (cmdOutput) cmdOutput.hidden = true;
        cmdInput.value = "";
        renderCommandList("");
        return;
      }
      const exact = commands.find((c) => c.label.toLowerCase() === raw);
      const picked = exact || filteredCommands[activeCmdIdx];
      if (picked) {
        picked.action();
      } else if (raw) {
        printCmd(raw, `command not found. try "help"`);
      }
    }
  });

  window.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const isCmdShortcut = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k";
    if (isCmdShortcut) {
      e.preventDefault();
      if (cmdModal && !cmdModal.hidden) {
        closeCmd();
      } else {
        openCmd();
      }
    } else if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      openCmd();
    } else if (e.key === "Escape" && lightboxEl && !lightboxEl.hidden) {
      e.preventDefault();
      closeFindsLightbox();
    } else if (e.key === "Escape" && cmdModal && !cmdModal.hidden) {
      e.preventDefault();
      closeCmd();
    }
  });
})();
