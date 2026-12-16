/*
 * ===================== PUBLICATION DATA =====================
 * Order here = order on the page (newest first is recommended).
 *
 *  authors – list of names, in paper order. Names listed in MY_AUTHOR_NAMES are shown in bold.
 *  title   – paper title (links to links.paper if present)
 *  venue   – conference / journal / workshop
 *  year    – e.g. 2026
 *  status  – "published" | "accepted" | "under-review" | "in-preparation"
 *  thumb   – optional { src, alt } small teaser image (4:3), e.g. a figure from the paper
 *  links   – optional { paper, arxiv, code, video, doi, ... } → small [text] links.
 *            doi can be just the identifier ("10.1109/...") or a full URL.
 *
 * Remove the placeholder entries below (marked TODO) and add the real ones.
 */
window.MY_AUTHOR_NAMES = [
  "J. P. B. da Silva",
  "João Pedro Braga da Silva",
  "J. P. Braga da Silva",
];

window.PUBLICATIONS = [
  {
    authors: ["W. F. Abreu", "O. R. Sandoval Rodriguez", "J. P. Braga da Silva", "M. Pita"],
    title: "Stereo Vision-Based UAV Positioning for Aircraft Inspection",
    venue: "28th International Congress of Mechanical Engineering (COBEM 2025), ABCM · Curitiba, Brazil",
    year: 2025,
    status: "accepted", // TODO: switch to "published" once the proceedings are out
    thumb: { src: "assets/img/pub-cobem2025.jpg", alt: "Inspection drone and ground station in front of an aircraft in the hangar" },
    links: {
      // TODO: ask Warley for the DOI / proceedings link
      // paper: "https://...",
      // doi: "10....",  (paper ID: COB-2025-0976)
    },
  },
];
