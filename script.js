/* Shared script for index.html and project.html — no libraries. */
(() => {
  "use strict";

  const PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const PUBLICATIONS = Array.isArray(window.PUBLICATIONS) ? window.PUBLICATIONS : [];
  const MY_NAMES = (window.MY_AUTHOR_NAMES || []).map(normalize);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- helpers ---------------- */
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      node.setAttribute(k, v === true ? "" : v);
    }
    for (const c of children) if (c != null) node.append(c);
    return node;
  }

  function normalize(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  const CAMERA_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h3l2-3h8l2 3h3v13H3z"/><circle cx="12" cy="13" r="4"/></svg>';

  function placeholder(text = "Photo coming soon") {
    const div = el("div", { class: "placeholder" });
    div.innerHTML = CAMERA_ICON;
    div.append(el("span", {}, text));
    return div;
  }

  /** <img> that turns into a placeholder if missing or broken. */
  function picture(image, { lazy = true, placeholderText } = {}) {
    if (!image || !image.src) return placeholder(placeholderText);
    const img = el("img", {
      src: image.src,
      alt: image.alt || "",
      loading: lazy ? "lazy" : "eager",
      decoding: "async",
    });
    if (image.position) img.style.objectPosition = image.position; // which part stays visible when cropped
    img.addEventListener("error", () => img.replaceWith(placeholder(placeholderText)));
    return img;
  }

  function projectUrl(p) {
    return "project.html?id=" + encodeURIComponent(p.id);
  }

  // Topic tags (green) followed by skills / tools (outlined).
  function tagList(tags, skills) {
    const ul = el("ul", { class: "tags", "aria-label": "Topics and skills" });
    (tags || []).forEach((t) => ul.append(el("li", {}, t)));
    (skills || []).forEach((t) => ul.append(el("li", { class: "skill" }, t)));
    return ul;
  }

  /* ---------------- footer year ---------------- */
  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));

  /* ---------------- copy-to-clipboard links (e.g. the email button) ---------------- */
  // <a href="mailto:…" data-copy="text" data-copy-msg="…">: copies instead of opening the mail app.
  // Without JavaScript the plain mailto link still works.
  let toastTimer;
  function toast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
      t = el("div", { id: "toast", class: "toast", role: "status", "aria-live": "polite" });
      document.body.append(t);
    }
    t.textContent = msg;
    t.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-shown"), 2200);
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // fallback for browsers / pages without the Clipboard API
      const ta = el("textarea", { readonly: "", style: "position:fixed;opacity:0" });
      ta.value = text;
      document.body.append(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) { /* ignore */ }
      ta.remove();
      return ok;
    }
  }
  document.querySelectorAll("[data-copy]").forEach((link) => {
    link.addEventListener("click", async (e) => {
      e.preventDefault();
      const text = link.dataset.copy;
      const ok = await copyText(text);
      toast(ok ? link.dataset.copyMsg || "Copied" : text);
    });
  });

  /* ---------------- navbar: show after the cover ---------------- */
  const nav = document.getElementById("site-nav");
  const cover = document.querySelector(".cover");
  if (nav && cover && nav.classList.contains("nav--auto") && "IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => nav.classList.toggle("is-shown", !entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" } // show once the cover is fully behind the nav
    ).observe(cover);
  } else if (nav) {
    nav.classList.add("is-shown");
  }

  /* ---------------- reveal on scroll ---------------- */
  const revealObserver =
    !reduceMotion && "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add("is-visible");
                obs.unobserve(e.target);
              }
            });
          },
          { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
        )
      : null;

  function observeReveals(root = document) {
    root.querySelectorAll(".reveal:not(.is-visible)").forEach((n) => {
      if (revealObserver) revealObserver.observe(n);
      else n.classList.add("is-visible");
    });
  }

  /* ================= HOME PAGE ================= */
  const grid = document.getElementById("project-grid");
  if (grid) {
    PROJECTS.forEach((p, i) => {
      const card = el("a", { class: "card", href: projectUrl(p) });
      const media = el("div", { class: "card-media" }, picture(p.thumb || p.cover));
      const head = el("div", { class: "card-head" }, el("h3", {}, p.title), p.period ? el("span", { class: "period" }, p.period) : null);
      const body = el("div", { class: "card-body" }, head, p.short ? el("p", {}, p.short) : null);
      if ((p.tags && p.tags.length) || (p.skills && p.skills.length)) body.append(tagList(p.tags, p.skills));
      card.append(media, body);

      const li = el("li", { class: "reveal", style: `--delay: ${(i % 3) * 80}ms` }, card);
      grid.append(li);
    });
  }

  const pubList = document.getElementById("pub-list");
  if (pubList) {
    const STATUS = {
      published: "Published",
      accepted: "Accepted",
      "under-review": "Under review",
      "in-preparation": "In preparation",
    };
    const LINK_ORDER = ["paper", "pdf", "arxiv", "doi", "code", "video", "slides", "project"];

    if (!PUBLICATIONS.length) {
      pubList.append(el("li", { class: "pubs-empty" }, "Publications coming soon."));
    }

    PUBLICATIONS.forEach((pub) => {
      const links = Object.entries(pub.links || {})
        .filter(([, url]) => url)
        .sort(([a], [b]) => (LINK_ORDER.indexOf(a) + 1 || 99) - (LINK_ORDER.indexOf(b) + 1 || 99))
        .map(([key, url]) => [key, key === "doi" && !/^https?:/i.test(url) ? "https://doi.org/" + url : url]);
      const paperUrl = (links.find(([k]) => k === "paper" || k === "pdf" || k === "arxiv") || [])[1];

      // thumbnail (Barron-style teaser on the left)
      const thumb = el("div", { class: "pub-thumb" }, picture(pub.thumb, { placeholderText: "" }));

      const title = el("h3", { class: "pub-title" },
        paperUrl ? el("a", { href: paperUrl, target: "_blank", rel: "noopener" }, pub.title) : pub.title);

      const authors = el("p", { class: "pub-authors" });
      (pub.authors || []).forEach((name, i) => {
        if (i > 0) authors.append(", ");
        authors.append(MY_NAMES.includes(normalize(name)) ? el("strong", {}, name) : name);
      });

      const venue = el("p", { class: "pub-venue" });
      if (pub.venue) venue.append(el("em", {}, pub.venue));
      if (pub.year) venue.append(pub.venue ? ", " : "", el("span", { class: "mono" }, String(pub.year)));

      const meta = el("div", { class: "pub-meta mono" });
      if (pub.status) {
        meta.append(el("span", { class: `badge badge--${pub.status}` }, STATUS[pub.status] || pub.status));
      }
      links.forEach(([key, href]) =>
        meta.append(el("a", { class: "pub-link", href, target: "_blank", rel: "noopener" }, key.toLowerCase()))
      );

      pubList.append(
        el("li", { class: "pub reveal" }, thumb, el("div", { class: "pub-body" }, title, authors, venue, meta))
      );
    });
  }

  /* ================= PROJECT PAGE ================= */
  const projectRoot = document.getElementById("project");
  if (projectRoot) renderProjectPage();

  function renderProjectPage() {
    const id = new URLSearchParams(location.search).get("id");
    const index = PROJECTS.findIndex((p) => p.id === id);
    const coverBox = document.getElementById("project-cover");
    const backLink = document.getElementById("back-link");

    // "Back to projects": if we came from the home page, go back in history so the
    // browser restores the exact scroll position. Otherwise, follow the link.
    backLink.addEventListener("click", (e) => {
      try {
        const ref = document.referrer ? new URL(document.referrer) : null;
        const fromHome = ref && ref.origin === location.origin && /(\/|index\.html)$/.test(ref.pathname);
        if (fromHome && history.length > 1) {
          e.preventDefault();
          history.back();
        }
      } catch (_) { /* fall back to the normal link */ }
    });

    if (index === -1) {
      document.title = "Project not found · Braga";
      coverBox.remove();
      document.getElementById("project-title").textContent = "Project not found";
      document.getElementById("project-summary").append(
        el("p", {}, "This project doesn't exist or was moved. Head back to the project list.")
      );
      return;
    }

    const p = PROJECTS[index];
    document.title = `${p.title} · Braga`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && p.short) metaDesc.setAttribute("content", p.short);

    // Cover
    coverBox.append(picture(p.cover, { lazy: false, placeholderText: "Cover photo coming soon" }));

    // Header
    document.getElementById("project-title").textContent = p.title;
    document.getElementById("project-tags").replaceWith(tagList(p.tags, p.skills));

    if (p.draft) document.getElementById("draft-note").hidden = false;

    // Summary: a list of blocks, in order. A string is a paragraph;
    // { carousel: [...] } is a photo carousel; { videos: [...] } is a row of videos with captions;
    // { figure: { src, alt, caption } } is one wide image or GIF with a caption;
    // { images: [{ src, alt, caption, ratio }] } is a row of images side by side, each with a caption.
    const summary = document.getElementById("project-summary");
    const blocks = Array.isArray(p.summary) ? p.summary : String(p.summary || p.short || "").split(/\n\s*\n/);
    blocks.filter(Boolean).forEach((b) => {
      if (typeof b === "string") summary.append(el("p", {}, b));
      else if (b.carousel) summary.append(carousel(b.carousel.filter((i) => i && i.src)));
      else if (b.videos) summary.append(videoGallery(b.videos.filter((v) => v && v.src)));
      else if (b.figure) summary.append(figure(b.figure));
      else if (b.images) summary.append(imageRow(b.images.filter((i) => i && i.src)));
    });

    // Results (optional bullets)
    const results = (p.results || []).filter(Boolean);
    if (results.length) {
      const ul = document.getElementById("project-results");
      results.forEach((r) => ul.append(el("li", {}, r)));
      document.getElementById("results-section").hidden = false;
    }

    // Links
    const LINK_LABELS = { github: "GitHub", paper: "Paper", video: "Video", website: "Website", demo: "Demo", slides: "Slides", pdf: "PDF" };
    const linkEntries = Object.entries(p.links || {}).filter(([, url]) => url);
    if (linkEntries.length) {
      const row = document.getElementById("project-links");
      linkEntries.forEach(([key, url]) =>
        row.append(el("a", { class: "btn", href: url, target: "_blank", rel: "noopener" }, (LINK_LABELS[key] || key) + " ↗"))
      );
      row.hidden = false;
    }

    // Gallery
    const gallery = (p.gallery || []).filter((g) => g && g.src);
    if (gallery.length) {
      const list = document.getElementById("project-gallery");
      gallery.forEach((g, i) => {
        const btn = el("button", { type: "button", "aria-label": `Open image ${i + 1} of ${gallery.length}: ${g.alt || p.title}` }, picture(g));
        btn.addEventListener("click", () => lightbox.open(gallery, i, btn));
        list.append(el("li", { class: "reveal", style: `--delay: ${(i % 3) * 60}ms` }, btn));
      });
      document.getElementById("gallery-section").hidden = false;
    }

    // Previous / next project
    const pager = document.getElementById("pager");
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    if (PROJECTS.length > 1) {
      pager.append(
        el("a", { class: "pager-link", href: projectUrl(prev), rel: "prev" }, el("span", {}, "← Previous"), el("strong", {}, prev.title)),
        el("a", { class: "pager-link pager-next", href: projectUrl(next), rel: "next" }, el("span", {}, "Next →"), el("strong", {}, next.title))
      );
    }
  }

  /* ---------------- photo carousel (project page) ---------------- */
  // Horizontal scroll-snap track (swipe on phones) + prev/next buttons and dots.
  function carousel(images) {
    const track = el("div", { class: "carousel-track", tabindex: "0", "aria-label": "Photos, use the arrow keys" });
    // An item whose src is a video (.mp4 / .webm) becomes a video slide (optional poster).
    const isVideo = (it) => /\.(mp4|webm)$/i.test(it.src);
    images.forEach((it, i) => {
      let media;
      if (isVideo(it)) {
        media = el("video", { controls: "", playsinline: "", preload: "metadata", "aria-label": it.alt || null });
        if (it.poster) media.poster = it.poster;
        media.append(el("source", { src: it.src, type: /\.webm$/i.test(it.src) ? "video/webm" : "video/mp4" }));
      } else {
        media = picture(it, { lazy: i > 0 });
      }
      track.append(el("figure", { class: "carousel-slide", "aria-label": `${i + 1} of ${images.length}` }, media));
    });
    const root = el("div", { class: "carousel", role: "region", "aria-roledescription": "carousel", "aria-label": "Project photos" }, track);
    if (images.length < 2) return root;

    const goTo = (i) => {
      const n = images.length;
      i = (i + n) % n;
      track.scrollTo({ left: i * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    };
    const currentIndex = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));

    const prev = el("button", { type: "button", class: "carousel-btn carousel-prev", "aria-label": "Previous photo" }, "‹");
    const next = el("button", { type: "button", class: "carousel-btn carousel-next", "aria-label": "Next photo" }, "›");
    prev.addEventListener("click", () => goTo(currentIndex() - 1));
    next.addEventListener("click", () => goTo(currentIndex() + 1));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
    });

    const dots = el("div", { class: "carousel-dots" });
    const dotBtns = images.map((_, i) => {
      const d = el("button", { type: "button", "aria-label": `Show photo ${i + 1}` });
      d.addEventListener("click", () => goTo(i));
      dots.append(d);
      return d;
    });
    const sync = () => {
      const c = currentIndex();
      dotBtns.forEach((d, i) => d.setAttribute("aria-current", i === c ? "true" : "false"));
      // a video keeps playing only while its slide is showing
      track.querySelectorAll(".carousel-slide").forEach((slide, i) => {
        const v = slide.querySelector("video");
        if (v && i !== c && !v.paused) v.pause();
      });
    };
    track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
    sync();

    root.append(prev, next, dots);
    return root;
  }

  /* ---------------- single figure (project page) ---------------- */
  function figure(f) {
    const fig = el("figure", { class: "project-figure" }, picture(f));
    if (f.caption) fig.append(el("figcaption", { class: "mono" }, f.caption));
    return fig;
  }

  /* ---------------- image row (project page) ---------------- */
  // Images side by side with captions. ratio (width / height) sizes the columns so all
  // images end up the same height and are never cropped. Click opens the lightbox.
  function imageRow(images) {
    const ratios = images.map((im) => Number(im.ratio) || 4 / 3);
    const list = el("ul", { class: "video-gallery image-row", style: `--cols: ${ratios.map((r) => r.toFixed(4) + "fr").join(" ")}` });
    images.forEach((im, i) => {
      const btn = el("button", { type: "button", "aria-label": `Open image: ${im.alt || im.caption || ""}`, style: `aspect-ratio: ${ratios[i]}` }, picture(im));
      btn.addEventListener("click", () => lightbox.open(images.map((x) => ({ src: x.src, alt: x.caption || x.alt })), i, btn));
      const fig = el("figure", {}, btn);
      if (im.caption) fig.append(el("figcaption", { class: "mono" }, im.caption));
      list.append(el("li", {}, fig));
    });
    return list;
  }

  /* ---------------- video gallery (project page) ---------------- */
  // Videos side by side, each with a caption. Only metadata loads until the visitor presses play.
  function videoGallery(videos) {
    // Each video may give ratio (width / height, default 16/9). Columns get widths proportional
    // to it, so portrait and landscape videos side by side end up the same height.
    const ratios = videos.map((v) => Number(v.ratio) || 16 / 9);
    const list = el("ul", { class: "video-gallery", style: `--cols: ${ratios.map((r) => r.toFixed(4) + "fr").join(" ")}` });
    videos.forEach((v, i) => {
      const video = el("video", { controls: "", playsinline: "", preload: "metadata", style: `aspect-ratio: ${ratios[i]}` });
      if (v.poster) video.poster = v.poster;
      video.append(el("source", { src: v.src, type: "video/mp4" }));
      const fig = el("figure", {}, video);
      if (v.caption) fig.append(el("figcaption", { class: "mono" }, v.caption));
      list.append(el("li", {}, fig));
    });
    // Only one video plays at a time
    list.addEventListener("play", (e) => {
      list.querySelectorAll("video").forEach((o) => { if (o !== e.target) o.pause(); });
    }, true);
    return list;
  }

  /* ---------------- lightbox (project page gallery) ---------------- */
  const lightbox = (() => {
    const dialog = document.getElementById("lightbox");
    if (!dialog) return { open() {} };
    const img = document.getElementById("lb-img");
    const caption = document.getElementById("lb-caption");
    const prev = dialog.querySelector(".lb-prev");
    const next = dialog.querySelector(".lb-next");
    let items = [], current = 0, returnFocus = null;

    function show() {
      const it = items[current];
      img.src = it.src;
      img.alt = it.alt || "";
      caption.textContent = (it.alt || "") + (items.length > 1 ? `  (${current + 1}/${items.length})` : "");
      prev.hidden = next.hidden = items.length < 2;
    }
    function step(d) {
      if (items.length < 2) return;
      current = (current + d + items.length) % items.length;
      show();
    }

    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => {
      img.removeAttribute("src");
      if (returnFocus) returnFocus.focus();
    });

    return {
      open(list, index, trigger) {
        items = list; current = index; returnFocus = trigger;
        show();
        dialog.showModal(); // native modal: focus trap + Esc to close
        dialog.querySelector(".lb-close").focus();
      },
    };
  })();

  observeReveals();
})();
