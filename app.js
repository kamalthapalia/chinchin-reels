/* Chinchin Reels — dashboard logic. No dependencies, no build step. */

(() => {
  'use strict';

  // Add a new reel here after putting its MP4 in videos/ and its poster in posters/.
  const VIDEOS = [
    {
      id: 'hqtest',
      title: 'Cartoon Dinosaurs (HQ Test)',
      hook: 'Real cartoon art, sharp, with moving slides.',
      topic: 'Dinosaurs',
      accent: '#8fd3ff',
      badge: 'New',
      date: '2026-12-15T18:00:00',
      duration: 10.0,
      durationLabel: '0:10',
      scenes: 4,
      width: 1080,
      height: 1920,
      fps: 30,
      sizeLabel: '7.4 MB',
      voice: 'af_heart · Kokoro TTS',
      voiceShort: 'af_heart',
      file: 'videos/hqtest.mp4',
      poster: 'posters/hqtest.jpg',
      description:
        'A 10-second test of the new high-quality style: real cartoon clipart from Openclipart (public domain), not pixelated, on a clean sky background. Four scenes (Stegosaurus, Tyrannosaurus rex, Triceratops and a send CTA) with smooth zoom, pan and tilt motion at 30 fps under fixed sharp titles, a female voice and a slow pulse score.',
      tags: ['Dinosaurs', 'Cartoon', 'Test', 'HQ', '10s'],
      caption:
        'Cartoon dinosaur test: Stegosaurus, Tyrannosaurus rex and Triceratops in sharp cartoon art. Send this to a friend who loves dinosaurs! #Dinosaurs #Cartoon #Dino #Science',
    },
    {
      id: 'dino2',
      title: 'The Giants (Part 2)',
      hook: 'Long-necked plant eaters grow as tall as buildings.',
      topic: 'Dinosaurs',
      accent: '#9be564',
      badge: 'Part 2',
      date: '2026-12-15T16:00:00',
      duration: 60.0,
      durationLabel: '1:00',
      scenes: 13,
      width: 1080,
      height: 1920,
      fps: 6,
      sizeLabel: '27.4 MB',
      voice: 'af_heart · Kokoro TTS',
      voiceShort: 'af_heart',
      file: 'videos/dino_part2.mp4',
      poster: 'posters/dino2.jpg',
      description:
        'Part 2 of 5. The Jurassic world, 201 to 145 million years ago: warm wet forests, Brachiosaurus, Diplodocus, Stegosaurus and Allosaurus, eggs, rivers, footprints and splitting land. Thirteen low-resolution pixel-art scenes that zoom, pan and tilt under fixed titles, exactly 360 frames at 6 fps, a calm female voice and a slow, soft pulse score.',
      tags: ['Dinosaurs', 'Science', 'History', 'Pixel Art', 'Part 2', '60s'],
      caption:
        'The giants of the Jurassic, part 2 of 5. 201 million years ago the world turns warm and wet, and long-necked dinosaurs grow as tall as buildings. Meet Brachiosaurus, Diplodocus, Stegosaurus and Allosaurus. Send this to a friend who loves dinosaurs! #Dinosaurs #Dino #Science #History #PixelArt',
    },
    {
      id: 'dino1',
      title: 'Dawn of the Dinosaurs (Part 1)',
      hook: 'A huge disaster kills almost everything. Then small runners take over.',
      topic: 'Dinosaurs',
      accent: '#9be564',
      badge: 'Part 1',
      date: '2026-12-15T14:00:00',
      duration: 60.0,
      durationLabel: '1:00',
      scenes: 13,
      width: 1080,
      height: 1920,
      fps: 6,
      sizeLabel: '27.6 MB',
      voice: 'af_heart · Kokoro TTS',
      voiceShort: 'af_heart',
      file: 'videos/dino_part1.mp4',
      poster: 'posters/dino1.jpg',
      description:
        'Part 1 of 5. The Triassic world, 252 to 201 million years ago: after a huge extinction, the first small dinosaurs appear, spread across Pangaea and survive the volcano disaster. Thirteen low-resolution pixel-art scenes, exactly 360 frames at 6 fps, a calm female voice and a slow, soft pulse score.',
      tags: ['Dinosaurs', 'Science', 'History', 'Pixel Art', 'Part 1', '60s'],
      caption:
        'Dawn of the dinosaurs, part 1 of 5. 252 million years ago a huge disaster kills most life on Earth. Then the first small dinosaurs appear and spread across Pangaea. Send this to a friend who loves dinosaurs! #Dinosaurs #Dino #Science #History #PixelArt',
    },
    {
      id: 'space',
      title: 'Space Travel in 33 Seconds',
      hook: 'A tiny beeping ball starts the space age.',
      topic: 'Space',
      accent: '#8fd3ff',
      badge: 'Space reel',
      date: '2026-12-15T12:00:00',
      duration: 33.333,
      durationLabel: '0:33',
      scenes: 7,
      width: 1080,
      height: 1920,
      fps: 6,
      sizeLabel: '13.0 MB',
      voice: 'af_heart · Kokoro TTS',
      voiceShort: 'af_heart',
      file: 'videos/space_reel.mp4',
      poster: 'posters/space.jpg',
      description:
        'Seven chunky low-resolution pixel-art scenes, from Sputnik to the Moon, the space station and Mars rovers. Exactly 200 frames at 6 fps, a calm female voice, typewriter captions and a slow, soft pulse score.',
      tags: ['Space', 'History', 'Pixel Art', 'Explainer', '33s'],
      caption:
        'Space travel in 33 seconds. From Sputnik to the Moon, the space station and Mars rovers, here is how we left Earth. Send this to a friend who loves space! #Space #SpaceTravel #History #HistoryTok #PixelArt',
    },
    {
      id: 'ww2',
      title: 'World War II in 40 Seconds',
      hook: 'World War Two starts with a lie.',
      topic: 'History',
      accent: '#f2c14e',
      badge: 'WW2 reel',
      date: '2026-12-15T10:00:00',
      duration: 40.0,
      durationLabel: '0:40',
      scenes: 10,
      width: 1080,
      height: 1920,
      fps: 30,
      sizeLabel: '53.6 MB',
      voice: 'am_puck · Kokoro TTS',
      voiceShort: 'am_puck',
      file: 'videos/ww2_reel.mp4',
      poster: 'posters/ww2.jpg',
      description:
        'Ten pixel-art scenes, from the invasion of Poland to the surrender in 1945. A static presenter GIF, typewriter captions on the dark gray band, a low cinematic score and an expressive voice.',
      tags: ['WW2', 'History', 'Pixel Art', 'Explainer', '40s'],
      caption:
        'World War II in 40 seconds. From the invasion of Poland to the end of the war, here is how it happened. Send this to a friend who loves history. #WW2 #WorldWarII #History #HistoryTok #WWII',
    },
    {
      id: 'inflation',
      title: 'Why Do Prices Go Up?',
      hook: 'Inflation, explained in 19 seconds.',
      topic: 'Economics',
      accent: '#8e9bff',
      badge: 'Earlier reel',
      date: '2026-12-15T08:00:00',
      duration: 18.837,
      durationLabel: '0:19',
      scenes: 5,
      width: 1080,
      height: 1920,
      fps: 30,
      sizeLabel: '9.5 MB',
      voice: 'am_puck · Kokoro TTS',
      voiceShort: 'am_puck',
      file: 'videos/inflation_reel.mp4',
      poster: 'posters/inflation.jpg',
      description:
        'The classroom explainer that started the studio. Too much money chasing too few goods, and why your paycheck buys less. Features the presenter, the girl and a typewriter thought bubble.',
      tags: ['Inflation', 'Economics', 'Money', 'Explainer', '19s'],
      caption:
        'Inflation, explained in 19 seconds. Prices go up when too much money chases too few goods. Save this, and send it to the friend who asks why everything costs more. #inflation #economics #money #personalfinance',
    },
  ];

  const ICON_PLAY =
    '<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M4.5 2.5 13 8l-8.5 5.5v-11Z"/></svg>';
  const ICON_DOWNLOAD =
    '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v8m0 0 3-3m-3 3L5 7M2.5 12.5h11"/></svg>';

  const state = {
    query: '',
    topic: 'all',
    sort: 'newest',
  };

  let visible = VIDEOS.slice();
  let activeId = null;
  let lastFocused = null;
  let copyTimer = null;

  const $ = (id) => document.getElementById(id);

  const els = {
    heroCount: $('hero-count'),
    latestPlay: $('latest-play'),
    latestPoster: $('latest-poster'),
    latestTag: $('latest-tag'),
    latestTitle: $('latest-title'),
    latestMeta: $('latest-meta'),
    latestHook: $('latest-hook'),
    heroPlay: $('hero-play'),
    statCount: $('stat-count'),
    statRuntime: $('stat-runtime'),
    statRuntimeSub: $('stat-runtime-sub'),
    resultCount: $('result-count'),
    searchInput: $('search-input'),
    topicChips: $('topic-chips'),
    sortSelect: $('sort-select'),
    clearFilters: $('clear-filters'),
    reelGrid: $('reel-grid'),
    emptyState: $('empty-state'),
    emptyClear: $('empty-clear'),
    modal: $('player-modal'),
    modalClose: $('modal-close'),
    video: $('modal-video'),
    modalKicker: $('modal-kicker'),
    modalTitle: $('modal-title'),
    modalHook: $('modal-hook'),
    modalDesc: $('modal-desc'),
    modalMeta: $('modal-meta'),
    modalTags: $('modal-tags'),
    modalCaption: $('modal-caption'),
    copyCaption: $('copy-caption'),
    modalDownload: $('modal-download'),
    modalPrev: $('modal-prev'),
    modalNext: $('modal-next'),
  };

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));

  const pad2 = (num) => String(num).padStart(2, '0');

  const formatRuntime = (seconds) => {
    const total = Math.round(seconds);
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${pad2(secs)}`;
  };

  const getVideo = (id) => VIDEOS.find((video) => video.id === id);

  // ---------- Header hero + stats ----------

  function renderOverview() {
    const latest = VIDEOS.slice().sort((a, b) => new Date(b.date) - new Date(a.date))[0];
    const totalSeconds = VIDEOS.reduce((sum, video) => sum + video.duration, 0);

    els.heroCount.textContent = pad2(VIDEOS.length);
    els.statCount.textContent = pad2(VIDEOS.length);
    els.statRuntime.textContent = formatRuntime(totalSeconds);
    els.statRuntimeSub.textContent = `${totalSeconds.toFixed(1)} seconds of video`;

    els.latestTitle.textContent = latest.title;
    els.latestMeta.textContent = `${latest.topic} · ${latest.durationLabel} · ${latest.scenes} scenes`;
    els.latestHook.textContent = latest.hook;
    els.latestPoster.src = latest.poster;
    els.latestPoster.alt = `Poster for ${latest.title}`;
    els.latestTag.textContent = latest.badge;
    els.latestPlay.dataset.play = latest.id;
    els.latestPlay.setAttribute('aria-label', `Play latest reel: ${latest.title}`);
    els.heroPlay.dataset.play = latest.id;
    els.heroPlay.setAttribute('aria-label', `Play latest reel: ${latest.title}`);
  }

  // ---------- Topic chips ----------

  function renderChips() {
    const topics = Array.from(new Set(VIDEOS.map((video) => video.topic)));
    const items = [{key: 'all', label: 'All reels', count: VIDEOS.length}].concat(
      topics.map((topic) => ({
        key: topic,
        label: topic,
        count: VIDEOS.filter((video) => video.topic === topic).length,
      }))
    );

    els.topicChips.innerHTML = items
      .map(
        (item) =>
          `<button class="chip" type="button" data-topic="${esc(item.key)}" aria-pressed="false">${esc(
            item.label
          )} <span class="chip-count">${item.count}</span></button>`
      )
      .join('');
  }

  // ---------- Grid ----------

  function cardTemplate(video) {
    const isPrimaryBadge = video.badge === 'New';
    return `
      <article class="reel-card" style="--accent:${esc(video.accent)}" data-id="${esc(video.id)}">
        <div class="reel-poster">
          <img src="${esc(video.poster)}" alt="Poster for ${esc(video.title)}" width="540" height="960" loading="eager" decoding="async" />
          <button class="poster-btn" type="button" data-play="${esc(video.id)}" aria-label="Play ${esc(video.title)}">
            <span class="poster-top">
              <span class="badge ${isPrimaryBadge ? '' : 'badge-muted'}">${esc(video.badge)}</span>
            </span>
            <span class="poster-play" aria-hidden="true">${ICON_PLAY}</span>
            <span class="poster-bottom">
              <span class="poster-cta">Watch reel</span>
              <span class="poster-duration">${esc(video.durationLabel)}</span>
            </span>
          </button>
        </div>
        <div class="reel-body">
          <p class="reel-kicker">
            <span class="kicker-dot" aria-hidden="true"></span>${esc(video.topic)}
            <span class="kicker-sep">/</span><span class="kicker-dim">${video.scenes} scenes</span>
          </p>
          <h3 class="reel-title">${esc(video.title)}</h3>
          <p class="reel-hook">${esc(video.hook)}</p>
          <p class="reel-desc">${esc(video.description)}</p>
          <dl class="reel-meta">
            <div><dt>Runtime</dt><dd>${esc(video.durationLabel)}</dd></div>
            <div><dt>File size</dt><dd>${esc(video.sizeLabel)}</dd></div>
            <div><dt>Format</dt><dd>${video.width}×${video.height}</dd></div>
            <div><dt>Voice</dt><dd>${esc(video.voiceShort)}</dd></div>
          </dl>
          <div class="tag-row">${video.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('')}</div>
          <div class="card-actions">
            <button class="btn btn-primary" type="button" data-play="${esc(video.id)}">${ICON_PLAY}<span>Watch reel</span></button>
            <a class="btn btn-ghost" href="${esc(video.file)}" download="${esc(video.file.split('/').pop())}">${ICON_DOWNLOAD}<span>Download MP4</span></a>
          </div>
        </div>
      </article>`;
  }

  function renderGrid() {
    els.reelGrid.innerHTML = visible.map(cardTemplate).join('');
    els.reelGrid.hidden = visible.length === 0;
    els.emptyState.hidden = visible.length !== 0;
  }

  function updateChips() {
    els.topicChips.querySelectorAll('.chip').forEach((chip) => {
      const isActive = chip.dataset.topic === state.topic;
      chip.classList.toggle('is-active', isActive);
      chip.setAttribute('aria-pressed', String(isActive));
    });
  }

  function updateResultInfo() {
    const filtersOn = state.query.trim() !== '' || state.topic !== 'all';
    els.resultCount.textContent =
      visible.length === 0
        ? 'No reels match'
        : filtersOn
          ? `Showing ${visible.length} of ${VIDEOS.length} reels`
          : `Showing all ${VIDEOS.length} reels`;
    els.clearFilters.hidden = !filtersOn;
  }

  const sorters = {
    newest: (a, b) => new Date(b.date) - new Date(a.date),
    oldest: (a, b) => new Date(a.date) - new Date(b.date),
    longest: (a, b) => b.duration - a.duration,
    shortest: (a, b) => a.duration - b.duration,
    az: (a, b) => a.title.localeCompare(b.title),
  };

  function applyFilters() {
    const query = state.query.trim().toLowerCase();
    const tokens = query ? query.split(/\s+/).filter(Boolean) : [];

    visible = VIDEOS.filter((video) => {
      if (state.topic !== 'all' && video.topic !== state.topic) return false;
      if (tokens.length === 0) return true;
      const haystack = [video.title, video.hook, video.description, video.topic, video.tags.join(' ')]
        .join(' ')
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    }).sort(sorters[state.sort]);

    renderGrid();
    updateChips();
    updateResultInfo();
  }

  function clearFilters() {
    state.query = '';
    state.topic = 'all';
    els.searchInput.value = '';
    applyFilters();
    els.searchInput.focus({preventScroll: true});
  }

  // ---------- Player modal ----------

  function metaTemplate(video) {
    const rows = [
      ['Runtime', video.durationLabel],
      ['Format', `${video.width}×${video.height}`],
      ['Frame rate', `${video.fps} fps`],
      ['Scenes', String(video.scenes)],
      ['File size', video.sizeLabel],
      ['Voice', video.voice],
      ['Topic', video.topic],
      ['MP4 file', video.file.split('/').pop()],
    ];
    return rows
      .map(
        ([label, value]) =>
          `<div><dt>${esc(label)}</dt><dd title="${esc(value)}">${esc(value)}</dd></div>`
      )
      .join('');
  }

  function resetCopyButton() {
    els.copyCaption.textContent = 'Copy caption';
    els.copyCaption.classList.remove('is-copied');
  }

  function updateModalNav() {
    const index = VIDEOS.findIndex((video) => video.id === activeId);
    const many = VIDEOS.length > 1;
    els.modalPrev.disabled = !many;
    els.modalNext.disabled = !many;
    if (index >= 0 && many) {
      const prev = VIDEOS[(index - 1 + VIDEOS.length) % VIDEOS.length];
      const next = VIDEOS[(index + 1) % VIDEOS.length];
      els.modalPrev.setAttribute('aria-label', `Previous reel: ${prev.title}`);
      els.modalNext.setAttribute('aria-label', `Next reel: ${next.title}`);
    }
  }

  function openModal(id) {
    const video = getVideo(id);
    if (!video) return;

    const wasOpen = els.modal.classList.contains('is-open');
    if (!wasOpen) lastFocused = document.activeElement;
    activeId = video.id;

    if (copyTimer) {
      window.clearTimeout(copyTimer);
      copyTimer = null;
    }
    resetCopyButton();

    els.modalKicker.textContent = `${video.topic} · ${video.durationLabel} · ${video.scenes} scenes`;
    els.modalKicker.style.color = video.accent;
    els.modalTitle.textContent = video.title;
    els.modalHook.textContent = video.hook;
    els.modalHook.style.color = video.accent;
    els.modalDesc.textContent = video.description;
    els.modalMeta.innerHTML = metaTemplate(video);
    els.modalTags.innerHTML = video.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join('');
    els.modalCaption.textContent = video.caption;
    els.modalDownload.href = video.file;
    els.modalDownload.setAttribute('download', video.file.split('/').pop());
    els.modalDownload.setAttribute('aria-label', `Download ${video.title} as MP4`);

    els.video.poster = video.poster;
    els.video.src = video.file;
    els.video.setAttribute('aria-label', `${video.title} video player`);
    els.video.load();

    updateModalNav();

    els.modal.classList.add('is-open');
    els.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const playPromise = els.video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        /* Autoplay can be blocked when the modal opens from a shared link. Controls stay usable. */
      });
    }

    els.modalClose.focus({preventScroll: true});

    try {
      window.history.replaceState(null, '', `#reel=${encodeURIComponent(video.id)}`);
    } catch (error) {
      /* file:// can block history updates. Ignore. */
    }
  }

  function closeModal() {
    if (!els.modal.classList.contains('is-open')) return;

    els.modal.classList.remove('is-open');
    els.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    els.video.pause();
    els.video.removeAttribute('src');
    els.video.removeAttribute('poster');
    els.video.load();

    activeId = null;

    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (error) {
      /* Ignore on file://. */
    }

    const target = lastFocused && document.contains(lastFocused) ? lastFocused : els.heroPlay;
    if (target && typeof target.focus === 'function') {
      target.focus({preventScroll: true});
    }
  }

  function stepModal(step) {
    if (!activeId) return;
    const index = VIDEOS.findIndex((video) => video.id === activeId);
    if (index < 0) return;
    const nextIndex = (index + step + VIDEOS.length) % VIDEOS.length;
    openModal(VIDEOS[nextIndex].id);
  }

  async function copyCaption() {
    const video = getVideo(activeId);
    if (!video) return;

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(video.caption);
        copied = true;
      }
    } catch (error) {
      copied = false;
    }

    if (!copied) {
      const area = document.createElement('textarea');
      area.value = video.caption;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand('copy');
      } catch (error) {
        copied = false;
      }
      document.body.removeChild(area);
    }

    els.copyCaption.textContent = copied ? 'Copied ✓' : 'Select and copy';
    els.copyCaption.classList.toggle('is-copied', copied);
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(resetCopyButton, 1800);
  }

  // ---------- Events ----------

  els.searchInput.addEventListener('input', (event) => {
    state.query = event.target.value;
    applyFilters();
  });

  els.topicChips.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-topic]');
    if (!chip) return;
    state.topic = chip.dataset.topic;
    applyFilters();
  });

  els.sortSelect.addEventListener('change', (event) => {
    state.sort = event.target.value;
    applyFilters();
  });

  els.clearFilters.addEventListener('click', clearFilters);
  els.emptyClear.addEventListener('click', clearFilters);

  document.addEventListener('click', (event) => {
    const playTarget = event.target.closest('[data-play]');
    if (playTarget) {
      openModal(playTarget.dataset.play);
      return;
    }
    if (event.target.closest('[data-close-modal]')) {
      closeModal();
    }
  });

  els.modalClose.addEventListener('click', closeModal);
  els.modalPrev.addEventListener('click', () => stepModal(-1));
  els.modalNext.addEventListener('click', () => stepModal(1));
  els.copyCaption.addEventListener('click', copyCaption);

  document.addEventListener('keydown', (event) => {
    if (!els.modal.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }

    const inVideo = event.target === els.video;
    if (!inVideo && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
      if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) {
        return;
      }
      event.preventDefault();
      stepModal(event.key === 'ArrowRight' ? 1 : -1);
    }
  });

  els.modal.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;

    const focusable = Array.from(
      els.modal.querySelectorAll(
        'button:not([disabled]), a[href], video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);

    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // Close the player if the video ends? No: let it rest on the last frame so the CTA stays visible.

  // ---------- Init ----------

  renderOverview();
  renderChips();
  applyFilters();

  // Shareable link: #reel=ww2
  const deepLink = window.location.hash.match(/^#reel=([a-z0-9-]+)$/i);
  if (deepLink && getVideo(deepLink[1])) {
    openModal(deepLink[1]);
  }
})();
