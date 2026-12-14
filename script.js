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
    img.addEventListener("error", () => img.replaceWith(placeholder(placeholderText)));
    return img;
  }

  function projectUrl(p) {
    return "project.html?id=" + encodeURIComponent(p.id);
  }

  function tagList(tags) {
    const ul = el("ul", { class: "tags", "aria-label": "Tags" });
    (tags || []).forEach((t) => ul.append(el("li", {}, t)));
    return ul;
  }

  /* ---------------- footer year ---------------- */
  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));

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
      const media = el("div", { class: "card-media" }, picture(p.cover));
      const head = el("div", { class: "card-head" }, el("h3", {}, p.title), p.period ? el("span", { class: "period" }, p.period) : null);
      const body = el("div", { class: "card-body" }, head, p.short ? el("p", {}, p.short) : null);
      if (p.tags && p.tags.length) body.append(tagList(p.tags));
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
    const LINK_LABELS = { pdf: "PDF", doi: "DOI", code: "Code", video: "Video", slides: "Slides", arxiv: "arXiv" };

    if (!PUBLICATIONS.length) {
      pubList.append(el("li", { class: "pubs-empty" }, "Publications coming soon."));
    }

    PUBLICATIONS.forEach((pub) => {
      const authors = el("p", { class: "pub-authors" });
      (pub.authors || []).forEach((name, i) => {
        if (i > 0) authors.append(", ");
        authors.append(MY_NAMES.includes(normalize(name)) ? el("strong", {}, name) : name);
      });

      const meta = el("div", { class: "pub-meta" });
      if (pub.status) {
        meta.append(el("span", { class: `badge badge--${pub.status}` }, STATUS[pub.status] || pub.status));
      }
      Object.entries(pub.links || {}).forEach(([key, url]) => {
        if (!url) return;
        let href = url;
        if (key === "doi" && !/^https?:/i.test(url)) href = "https://doi.org/" + url;
        meta.append(el("a", { class: "pub-btn", href, target: "_blank", rel: "noopener" }, LINK_LABELS[key] || key));
      });

      pubList.append(
        el(
          "li",
          { class: "pub reveal" },
          el("span", { class: "pub-year" }, String(pub.year || "")),
          el(
            "div",
            { class: "pub-body" },
            el("h3", { class: "pub-title" }, pub.title),
            authors,
            pub.venue ? el("p", { class: "pub-venue" }, pub.venue) : null,
            meta
          )
        )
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
    const meta = document.getElementById("project-meta");
    [["Period", p.period], ["Role", p.role]].forEach(([k, v]) => {
      if (v) meta.append(el("div", {}, el("dt", {}, k), el("dd", {}, v)));
    });
    document.getElementById("project-tags").replaceWith(tagList(p.tags));
    if (p.draft) document.getElementById("draft-note").hidden = false;

    // Summary: one paragraph per array item (a single string also works)
    const summary = document.getElementById("project-summary");
    const paragraphs = Array.isArray(p.summary) ? p.summary : String(p.summary || p.short || "").split(/\n\s*\n/);
    paragraphs.filter(Boolean).forEach((t) => summary.append(el("p", {}, t)));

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
