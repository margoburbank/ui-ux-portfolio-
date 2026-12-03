import "./dock.css";
import { site } from "./projects";
import { h } from "./utils";

export type AppId =
  | "indesign" | "photoshop" | "illustrator"
  | "caution" | "notes" | "photos" | "vscode" | "spotify"
  | "linkedin" | "pinterest" | "gmail" | "trash";

const svg = (inner: string): string =>
  `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;

const petalColors = ["#ffd60a", "#ff9f0a", "#ff453a", "#ff375f", "#bf5af2", "#0a84ff", "#64d2ff", "#30d158"];
const petals = petalColors
  .map((c, i) => `<ellipse cx="50" cy="32" rx="12" ry="19" fill="${c}" fill-opacity=".85" transform="rotate(${i * 45} 50 50)" style="mix-blend-mode:multiply"/>`)
  .join("");

const apps: Record<AppId, { label: string; html: string }> = {
  indesign:    { label: "InDesign",     html: "Id" },
  photoshop:   { label: "Photoshop",    html: "Ps" },
  illustrator: { label: "Illustrator",  html: "Ai" },
  caution: {
    label: "Caution",
    html: svg(`<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd84a"/><stop offset="1" stop-color="#ff9f0a"/></linearGradient></defs>
      <polygon points="50,20 86,80 14,80" fill="url(#cg)" stroke="#ffb41f" stroke-width="10" stroke-linejoin="round"/>
      <path d="M50 42V62" stroke="#3a2a00" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="73" r="4.5" fill="#3a2a00"/>`),
  },
  photos: { label: "Photos", html: svg(`<rect width="100" height="100" fill="#fff"/>${petals}`) },
  trash: {
    label: "Trash",
    html: svg(`<defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f4f4f7"/><stop offset=".5" stop-color="#c9c9d1"/><stop offset="1" stop-color="#e9e9ee"/></linearGradient></defs>
      <path d="M34 26 42 10 52 22 60 8 68 26Z" fill="#fff" stroke="#c9c9d1" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M22 28H78L71 88Q70 93 65 93H35Q30 93 29 88Z" fill="url(#tg)" stroke="#9a9aa6" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="50" cy="28" rx="28" ry="6" fill="#dcdce2" stroke="#9a9aa6" stroke-width="2"/>
      <path d="M36 36 38 90M50 36V91M64 36 62 90M25 52H75M27 70H73" stroke="#9a9aa6" stroke-width="1.5" opacity=".8"/>`),
  },
  notes: {
    label: "Notes",
    html: svg(`<rect width="100" height="100" fill="#fffef8"/>
      <rect width="100" height="24" fill="#f9c80e"/>
      <path d="M14 46H86M14 62H86M14 78H86" stroke="#d9d9d4" stroke-width="2.5"/>`),
  },
  vscode: {
    label: "VS Code",
    html: svg(`<rect width="100" height="100" fill="#fff"/>
      <path fill-rule="evenodd" fill="#1f9cf0"
        d="M68 12 90 22V78L68 88 32 55 18 66 10 62V38L18 34 32 45ZM68 32 46 50 68 68Z"/>`),
  },
  spotify: {
    label: "Spotify",
    html: svg(`<circle cx="50" cy="50" r="34" fill="#1ed760"/>
      <g fill="none" stroke="#191414" stroke-linecap="round">
        <path d="M27 38Q50 30 73 42" stroke-width="6"/>
        <path d="M30 52Q50 45 70 55" stroke-width="5"/>
        <path d="M33 65Q50 59 67 67" stroke-width="4"/></g>`),
  },
  linkedin: {
    label: "linkedin",
    html: svg(`<g fill="none" stroke="#fff" stroke-width="6">
      <rect x="24" y="24" width="52" height="52" rx="15"/><circle cx="50" cy="50" r="12"/></g>
      <circle cx="66" cy="34" r="3" fill="#fff"/>`),
  },
  pinterest: {
    label: "Pinterest",
    html: svg(`<rect width="100" height="100" fill="#fff"/>
      <circle cx="50" cy="50" r="38" fill="#e60023"/>
      <g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round">
        <path d="M45 78 54 36"/>
        <path d="M52 36C66 33 75 42 72 53 69 63 59 67 49 62"/></g>`),
  },
  gmail: {
    label: "Gmail",
    html: svg(`<rect width="100" height="100" fill="#fff"/>
      <path d="M16 34 26 42V72H16Z" fill="#4285f4"/>
      <path d="M84 34 74 42V72H84Z" fill="#34a853"/>
      <path d="M16 34 22 28 50 49 78 28 84 34 50 60Z" fill="#ea4335"/>`),
  },
};

/* EDIT HERE: each inner list is a group, groups are separated by a divider */
const layout: AppId[][] = [
  ["indesign", "photoshop", "illustrator", "caution"],
  ["notes", "photos", "vscode", "spotify"],
  ["linkedin", "pinterest", "gmail"],
  ["trash"],
];

/* Icons listed here become links. Anything else is just an icon. */
const links: Partial<Record<AppId, string>> = {
  linkedin: "https://www.linkedin.com/in/margo-burbank/",
  pinterest: "https://www.pinterest.com/yourname",   // change to your profile
  gmail: `mailto:${site.email}`,
  spotify: "https://open.spotify.com",   // change to your profile if you like
};

export function buildDock(dock: HTMLElement): void {
  layout.forEach((group, gi) => {
    if (gi > 0) dock.append(h("i", "dock__sep"));
    group.forEach((id) => {
      const href = links[id];
      const item = href ? h("a", `dock__item app-${id}`) : h("span", `dock__item app-${id}`);
      item.innerHTML = apps[id].html;
      item.title = apps[id].label;
      if (item instanceof HTMLAnchorElement && href) {
        item.href = href;
        if (href.startsWith("http")) { item.target = "_blank"; item.rel = "noopener"; }
      }
      item.addEventListener("click", () => {          // macOS-style launch bounce
        item.classList.remove("is-bouncing");
        void item.offsetWidth;
        item.classList.add("is-bouncing");
      });
      item.addEventListener("animationend", () => item.classList.remove("is-bouncing"));
      dock.append(item);
    });
  });

  /* macOS-style magnification: icons grow as the cursor gets close */
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const MAX = 0.55, RANGE = 110;
  const items = (): NodeListOf<HTMLElement> => dock.querySelectorAll<HTMLElement>(".dock__item");
  dock.addEventListener("mousemove", (e) => {
    items().forEach((it) => {
      if (it.classList.contains("is-bouncing")) return;
      const r = it.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const scale = 1 + MAX * Math.max(0, 1 - d / RANGE) ** 2;
      it.style.transform = `scale(${scale})`;
    });
  });
  dock.addEventListener("mouseleave", () => items().forEach((it) => { it.style.transform = ""; }));
}