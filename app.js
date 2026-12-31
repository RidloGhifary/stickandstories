(() => {
  const S = window.SITE, $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const svg = d => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const icons = {
    youtube: svg('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'),
    tiktok: svg('<path d="M14 3v12a4.5 4.5 0 1 1-4.500-4.500M14 3c.5 3 2.500 4.800 5.500 5"/>'),
    instagram: svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.500 6.500h.01"/>'),
    facebook: svg('<circle cx="12" cy="12" r="9.500"/><path d="M13 21.500V10a2.500 2.500 0 0 1 2.500-2.500M10 13h5"/>')
  };
  const channel = S.socials.find(s => s.id === "youtube").url;
  const videoId = u => (String(u || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1];
  const fallbackFor = () => "assets/placeholders/episode.svg";
  const img = (src, fallback, alt = "") => `<img src="${esc(src)}" data-fallback="${fallback || fallbackFor(src)}" alt="${esc(alt)}" loading="lazy">`;
  // With a YouTube link the wide preview is the player itself; without one it is the thumbnail
  const thumb = (ep, i) => videoId(ep.youtube) ? `<div class="embed"><iframe src="https://www.youtube.com/embed/${videoId(ep.youtube)}" title="${esc(ep.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : `<button type="button" class="thumb" data-ep="${i}" aria-label="Play: ${esc(ep.title)}">${img(ep.image, i ? "" : "assets/placeholders/ep-musa.svg")}<span class="play"></span></button>`;

  $("#tagline").textContent = S.tagline;
  const sup = S.support;
  $("#support").innerHTML = sup && sup.url ? `<a class="support" href="${esc(sup.url)}" target="_blank" rel="noopener"><span>${esc(sup.label)}</span><small>${esc(sup.note)}</small></a>` : "";
  $("#pills").innerHTML = S.socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.name)}">${icons[s.id]}</a>`).join("");

  const latest = S.episodes[0];
  $("#featured").innerHTML = `${thumb(latest, 0)}<div class="info"><h3>${esc(latest.title)}</h3><p>${esc(latest.hook)}</p><button type="button" class="btn" data-ep="0">Watch the episode</button></div>`;

  $("#episodes").innerHTML = S.episodes.map((e, i) => `<article class="card">${thumb(e, i)}<h4>${esc(e.title)}</h4></article>`).join("") +
    `<article class="card next"><svg viewBox="0 0 70 54" aria-hidden="true"><circle cx="20" cy="12" r="7"/><path d="M20 19v17l-9 15M20 36l10 15M20 25l-10 7M20 25l18 2M38 27l20-18M55 7l7 7"/></svg><strong>${esc(S.comingNext.title)}</strong><span>${esc(S.comingNext.note)}</span></article>`;

  $("#shorts").innerHTML = S.shorts.map(s => `<figure class="short"><div class="clip"><video src="${esc(s.url)}#t=0.1" poster="${esc(s.image)}" playsinline preload="metadata" disablepictureinpicture disableremoteplayback aria-label="${esc(s.title)}"></video><button type="button" class="toggle" aria-label="Play: ${esc(s.title)}"></button></div><figcaption>${esc(s.title)}<small>${esc(s.label)}</small></figcaption></figure>`).join("");

  // A link that will not play as video is tried as an image, then shows placeholder art
  document.querySelectorAll(".clip video").forEach((v, i) => {
    v.addEventListener("error", () => {
      const s = S.shorts[i], a = document.createElement("a"), pic = new Image();
      a.href = s.url; a.target = "_blank"; a.rel = "noopener";
      pic.alt = s.title;
      pic.onerror = () => { pic.onerror = null; pic.src = "assets/placeholders/short.svg"; };
      pic.src = s.url;
      a.append(pic); v.parentElement.replaceChildren(a); // an image needs no play button
    }, { once: true });
  });
  // The play/pause button is the only control; sound is on
  document.querySelectorAll(".clip").forEach((clip, i) => {
    const v = clip.querySelector("video"), btn = clip.querySelector(".toggle");
    const show = () => {
      clip.classList.toggle("playing", !v.paused);
      btn.setAttribute("aria-label", `${v.paused ? "Play" : "Pause"}: ${S.shorts[i].title}`);
    };
    btn.addEventListener("click", () => {
      if (!v.paused) return v.pause();
      v.muted = false;
      v.play().catch(() => {}); // still uploading: stay on the placeholder
    });
    ["play", "pause", "ended"].forEach(n => v.addEventListener(n, show));
    v.addEventListener("contextmenu", e => e.preventDefault());
  });
  // Only one clip plays at a time
  document.addEventListener("play", e => document.querySelectorAll(".clip video").forEach(v => { if (v !== e.target) v.pause(); }), true);

  $("#bento").innerHTML = S.socials.map(s => `<a class="tile ${esc(s.id)}" href="${esc(s.url)}" target="_blank" rel="noopener">${icons[s.id]}<strong>${esc(s.what)}</strong><span class="handle">${esc(s.name)}: ${esc(s.handle)}</span><p>${esc(s.note)}</p><span class="go">${esc(s.action)}</span></a>`).join("");

  // Swap in placeholder art when a real image is missing
  document.querySelectorAll("img[data-fallback]").forEach(el => {
    const swap = () => { el.onerror = null; el.src = el.dataset.fallback; };
    el.onerror = swap;
    if (el.complete && !el.naturalWidth) swap();
  });

  // Player
  const dialog = $("#player"), frame = $("#frame");
  const play = i => {
    const ep = S.episodes[i], id = videoId(ep.youtube);
    if (!id || !dialog.showModal) { window.open(ep.youtube || channel, "_blank", "noopener"); return; }
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(ep.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    $("#onYoutube").href = `https://www.youtube.com/watch?v=${id}`;
    document.querySelectorAll(".embed iframe").forEach(f => f.src = f.src); // stop any inline playback
    document.querySelectorAll(".clip video").forEach(v => v.pause());
    dialog.showModal();
  };
  document.addEventListener("click", e => { const t = e.target.closest("[data-ep]"); if (t) play(+t.dataset.ep); });
  $("#watchLatest").onclick = () => play(0);
  dialog.addEventListener("close", () => frame.innerHTML = "");
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

  // Fade in on scroll
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .05 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  }

  // Drifting starlight
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#dust"), x = c.getContext("2d");
  let w, h;
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
  size(); addEventListener("resize", size);
  const dots = Array.from({ length: 40 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.4 + .4, v: Math.random() * .00025 + .00008 }));
  const draw = t => {
    x.clearRect(0, 0, w, h); x.fillStyle = "#FFD27D";
    for (const d of dots) {
      d.y = (d.y - d.v + 1) % 1;
      x.globalAlpha = .35 + .35 * Math.sin(t / 900 + d.x * 20);
      x.beginPath(); x.arc(d.x * w + Math.sin(t / 3000 + d.y * 9) * 12, d.y * h, d.r, 0, 7); x.fill();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();
