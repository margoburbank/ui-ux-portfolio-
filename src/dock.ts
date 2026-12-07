import "./dock.css";
import { site } from "./projects";
import { asset, h } from "./utils";
import { hasWindow, openApp } from "./appwindows";



export type AppId =
  | "indesign" | "photoshop" | "illustrator"
  | "caution" | "notes" | "photos" | "vscode" | "spotify"
  | "linkedin" | "pinterest" | "gmail" | "trash";

export const iconFiles: Partial<Record<AppId, string>> = {
  indesign: "icons/indesign.png",
  photoshop: "icons/photoshop.png",
  illustrator: "icons/illustrator.png",
  notes: "icons/notes.png",
  photos: "icons/photos.png",
  vscode: "icons/vs code.png",
  spotify: "icons/spotify.png",
  linkedin: "icons/linkedin.png",
  pinterest: "icons/pinterest.png",
  gmail: "icons/gmail.png",
  trash: "icons/trash.png",
  caution: "icons/error.png",
};

  const svg = (inner: string): string =>
  `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;

const petalColors = ["#ffd60a", "#ff9f0a", "#ff453a", "#ff375f", "#bf5af2", "#0a84ff", "#64d2ff", "#30d158"];
const petals = petalColors
  .map((c, i) => `<ellipse cx="50" cy="31" rx="12" ry="19" fill="${c}" fill-opacity=".88" transform="rotate(${i * 45} 50 50)" style="mix-blend-mode:multiply"/>`)
  .join("");

export const apps: Record<AppId, { label: string; html: string }> = {
  indesign:    { label: "Adobe InDesign",    html: "Id" },
  photoshop:   { label: "Adobe Photoshop",   html: "Ps" },
  illustrator: { label: "Adobe Illustrator", html: "Ai" },
  caution: {
    label: "Caution",
    html: svg(`<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd84a"/><stop offset="1" stop-color="#ff9f0a"/></linearGradient></defs>
      <polygon points="50,20 86,80 14,80" fill="url(#cg)" stroke="#ffb41f" stroke-width="10" stroke-linejoin="round"/>
      <path d="M50 42V62" stroke="#3a2a00" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="73" r="4.5" fill="#3a2a00"/>`),
  },
  notes: {
    label: "Notes",
    html: svg(`<defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffdf3d"/><stop offset="1" stop-color="#ffc800"/></linearGradient></defs>
      <rect width="100" height="100" fill="#fffefa"/>
      <rect width="100" height="27" fill="url(#ng)"/>
      <path d="M17 47H83M17 63H83M17 79H62" stroke="#dcdce1" stroke-width="3" stroke-linecap="round"/>`),
  },
  photos: { label: "Photos", html: svg(`<rect width="100" height="100" fill="#fafafa"/>${petals}`) },
  vscode: {
    label: "Visual Studio Code",
    html: svg(`<defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#3bbcff"/><stop offset="1" stop-color="#0a74cf"/></linearGradient></defs>
      <rect width="100" height="100" fill="#fff"/>
      <g transform="translate(17 17) scale(2.75)"><path fill-rule="evenodd" fill="url(#vg)"
        d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/></g>`),
  },
  spotify: {
    label: "Spotify",
    html: svg(`<circle cx="50" cy="50" r="35" fill="#1ed760"/>
      <g fill="none" stroke="#121212" stroke-linecap="round">
        <path d="M26 37Q50 29 74 41" stroke-width="6.5"/>
        <path d="M29.5 51Q50 44 70.5 54" stroke-width="5.5"/>
        <path d="M33 65Q50 59 67 67" stroke-width="4.5"/></g>`),
  },
  linkedin: {
    label: "LinkedIn",
    html: svg(`<rect width="100" height="100" fill="#0a66c2"/>
      <text x="17" y="77" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="64" letter-spacing="-2" fill="#fff">in</text>`),
  },
  pinterest: {
    label: "Pinterest",
    html: svg(`<rect width="100" height="100" fill="#e60023"/>
      <circle cx="50" cy="50" r="36" fill="#fff"/>
      <g fill="none" stroke="#e60023" stroke-width="7" stroke-linecap="round">
        <path d="M46 77 54 37"/>
        <path d="M52 37C65 34 74 42 71 53 68 63 59 66 50 62"/></g>`),
  },
  gmail: {
    label: "Gmail",
    html: svg(`<rect width="100" height="100" fill="#fff"/>
      <path d="M16 34 26 42V72H16Z" fill="#4285f4"/>
      <path d="M84 34 74 42V72H84Z" fill="#34a853"/>
      <path d="M16 34 22 28 50 49 78 28 84 34 50 60Z" fill="#ea4335"/>
      <path d="M84 34 78 28 74 31V42Z" fill="#fbbc04"/>`),
  },
  trash: {
    label: "Trash",
    html: svg(`<defs><linearGradient id="tg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f4f4f7"/><stop offset=".5" stop-color="#c9c9d1"/><stop offset="1" stop-color="#e9e9ee"/></linearGradient></defs>
      <path d="M34 26 42 10 52 22 60 8 68 26Z" fill="#fff" stroke="#c9c9d1" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M22 28H78L71 88Q70 93 65 93H35Q30 93 29 88Z" fill="url(#tg)" stroke="#9a9aa6" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="50" cy="28" rx="28" ry="6" fill="#dcdce2" stroke="#9a9aa6" stroke-width="2"/>
      <path d="M36 36 38 90M50 36V91M64 36 62 90M25 52H75M27 70H73" stroke="#9a9aa6" stroke-width="1.5" opacity=".8"/>`),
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
export const links: Partial<Record<AppId, string>> = {
  linkedin: "https://www.linkedin.com/in/margo-burbank/",
  pinterest: "https://margoburbank.vercel.app/",   // change to your profile
  gmail: `mailto:${site.email}`,
  spotify: "https://open.spotify.com",               // change to your profile if you like
};

export function buildDock(dock: HTMLElement): void {
  layout.forEach((group, gi) => {
    if (gi > 0) dock.append(h("i", "dock__sep"));
    group.forEach((id) => {
      const href = links[id];
      const item = href ? h("a", `dock__item app-${id}`) : h("span", `dock__item app-${id}`);
      const file = iconFiles[id];

      const icon = h("span", file ? "dock__icon dock__icon--img" : "dock__icon");
      if (file) {
        const im = new Image();
        im.src = asset(file);
        im.alt = "";
        im.draggable = false;
        icon.append(im);
      } else {
        icon.innerHTML = apps[id].html;
      }

      item.append(icon, h("span", "dock__label", apps[id].label));   // hover name, like the Mac dock
      item.setAttribute("aria-label", apps[id].label);
            if (item instanceof HTMLAnchorElement && href) {
        item.href = href;
        if (href.startsWith("http")) { item.target = "_blank"; item.rel = "noopener"; }
      } else if (hasWindow(id)) {
        item.setAttribute("role", "button");
        item.tabIndex = 0;
        item.addEventListener("click", () => openApp(id));
        item.addEventListener("keydown", (e) => { if (e.key === "Enter") openApp(id); });
      } else {
        item.setAttribute("role", "img");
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
      const r = it.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const scale = 1 + MAX * Math.max(0, 1 - d / RANGE) ** 2;
      it.style.setProperty("--scale", scale.toFixed(3));
    });
  });
  dock.addEventListener("mouseleave", () => items().forEach((it) => it.style.removeProperty("--scale")));
}