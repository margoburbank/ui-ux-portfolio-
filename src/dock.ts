
import "./dock.css";
import { site } from "./projects";
import { h } from "./utils";

export type AppId =
  | "indesign" | "photoshop" | "illustrator"
  | "caution" | "notes" | "photos" | "vscode" | "spotify"
  | "linkedin" | "pinterest" | "gmail" | "trash";

const svg = (inner: string): string =>
  `<svg viewBox="0 0 100 100" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

const apps: Record<AppId, { label: string; html: string }> = {
  indesign: {
    label: "Adobe InDesign",
    html: svg(`
      <defs>
        <linearGradient id="idbg" x2="1" y2="1">
          <stop stop-color="#54102f"/>
          <stop offset="1" stop-color="#210018"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="url(#idbg)"/>
      <text x="50" y="65" text-anchor="middle" fill="#ff4b91"
        font-size="43" font-weight="600" font-family="Arial,sans-serif">Id</text>
    `),
  },

  photoshop: {
    label: "Adobe Photoshop",
    html: svg(`
      <defs>
        <linearGradient id="psbg" x2="1" y2="1">
          <stop stop-color="#063c65"/>
          <stop offset="1" stop-color="#001329"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="url(#psbg)"/>
      <text x="50" y="65" text-anchor="middle" fill="#31a8ff"
        font-size="43" font-weight="600" font-family="Arial,sans-serif">Ps</text>
    `),
  },

  illustrator: {
    label: "Adobe Illustrator",
    html: svg(`
      <defs>
        <linearGradient id="aibg" x2="1" y2="1">
          <stop stop-color="#542600"/>
          <stop offset="1" stop-color="#1e0d00"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="url(#aibg)"/>
      <text x="50" y="65" text-anchor="middle" fill="#ffad32"
        font-size="43" font-weight="600" font-family="Arial,sans-serif">Ai</text>
    `),
  },

  caution: {
    label: "Caution",
    html: svg(`
      <defs>
        <linearGradient id="cautionbg" x2="0" y2="1">
          <stop stop-color="#ffe66d"/>
          <stop offset="1" stop-color="#ff9f0a"/>
        </linearGradient>
      </defs>
      <path d="M50 9 96 88H4Z" fill="url(#cautionbg)"
        stroke="#e58b00" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 34V60" stroke="#3b2b00" stroke-width="8" stroke-linecap="round"/>
      <circle cx="50" cy="73" r="4.5" fill="#3b2b00"/>
    `),
  },

  notes: {
    label: "Notes",
    html: svg(`
      <defs>
        <linearGradient id="notesbg" x2="0" y2="1">
          <stop stop-color="#fff"/>
          <stop offset="1" stop-color="#f4f3ee"/>
        </linearGradient>
      </defs>
      <rect x="8" y="7" width="84" height="86" rx="12" fill="url(#notesbg)"/>
      <path d="M8 19Q8 7 20 7H80Q92 7 92 19V31H8Z" fill="#ffd60a"/>
      <path d="M23 47H77M23 61H77M23 75H65"
        stroke="#c9c9c9" stroke-width="3" stroke-linecap="round"/>
    `),
  },

  photos: {
    label: "Photos",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#fff"/>
      <g transform="translate(50 50)">
        ${Array.from({ length: 8 }, (_, i) => {
          const colors = ["#ff453a", "#ff9f0a", "#ffd60a", "#30d158",
            "#64d2ff", "#0a84ff", "#bf5af2", "#ff375f"];
          return `<ellipse cx="0" cy="-19" rx="10" ry="19"
            fill="${colors[i]}" transform="rotate(${i * 45})"/>`;
        }).join("")}
        <circle r="8" fill="#fff"/>
      </g>
    `),
  },

  vscode: {
    label: "Visual Studio Code",
    html: svg(`
      <defs>
        <linearGradient id="vscodebg" x2="1" y2="1">
          <stop stop-color="#40c4ff"/>
          <stop offset="1" stop-color="#007acc"/>
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="20" fill="#102c42"/>
      <path d="M72 10 94 20V80L72 90 30 56 16 67 7 62V38L16 33 30 44Z"
        fill="url(#vscodebg)"/>
      <path d="M72 31 46 50 72 69Z" fill="#fff" opacity=".95"/>
      <path d="M30 44 46 50 30 56 20 50Z" fill="#fff" opacity=".8"/>
    `),
  },

  spotify: {
    label: "Spotify",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#191414"/>
      <circle cx="50" cy="50" r="38" fill="#1ed760"/>
      <g fill="none" stroke="#191414" stroke-linecap="round">
        <path d="M26 39Q50 29 75 42" stroke-width="6"/>
        <path d="M30 52Q51 44 70 55" stroke-width="5"/>
        <path d="M34 65Q51 58 66 67" stroke-width="4"/>
      </g>
    `),
  },

  linkedin: {
    label: "LinkedIn",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#0a66c2"/>
      <text x="50" y="70" text-anchor="middle" fill="#fff"
        font-size="58" font-weight="700" font-family="Arial,sans-serif">in</text>
    `),
  },

  pinterest: {
    label: "Pinterest",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#fff"/>
      <circle cx="50" cy="50" r="43" fill="#e60023"/>
      <path d="M44 79 53 48Q55 40 62 40Q73 40 68 53Q64 65 54 62"
        fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      <path d="M43 60 37 87" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    `),
  },

  gmail: {
    label: "Gmail",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#fff"/>
      <path d="M15 77V31Q15 22 23 27L50 48 77 27Q85 22 85 31V77"
        fill="none" stroke="#ea4335" stroke-width="11" stroke-linejoin="round"/>
      <path d="M15 39V77" stroke="#4285f4" stroke-width="11"/>
      <path d="M85 39V77" stroke="#34a853" stroke-width="11"/>
      <path d="M15 77H29" stroke="#4285f4" stroke-width="11"/>
      <path d="M71 77H85" stroke="#34a853" stroke-width="11"/>
    `),
  },

  trash: {
    label: "Trash",
    html: svg(`
      <path d="M29 25 35 10H65L71 25" fill="#f4f4f7"
        stroke="#9a9aa6" stroke-width="2"/>
      <path d="M20 28H80L73 88Q72 93 66 93H34Q28 93 27 88Z"
        fill="#d8dbe2" stroke="#8d929d" stroke-width="2"/>
      <path d="M35 38 38 85M50 38V87M65 38 62 85"
        stroke="#9297a2" stroke-width="3" stroke-linecap="round"/>
      <path d="M25 54H75M27 72H73"
        stroke="#9297a2" stroke-width="2" opacity=".7"/>
      <path d="M17 27H83" stroke="#777d88" stroke-width="4" stroke-linecap="round"/>
    `),
  },
};

/* Each inner list is a group. Groups are separated by a divider. */
const layout: AppId[][] = [
  ["indesign", "photoshop", "illustrator", "caution"],
  ["notes", "photos", "vscode", "spotify"],
  ["linkedin", "pinterest", "gmail"],
  ["trash"],
];

/* Apps listed here become clickable links. */
const links: Partial<Record<AppId, string>> = {
  linkedin: site.linkedin,
  gmail: `mailto:${site.email}`,
  spotify: "https://open.spotify.com",
  pinterest: "https://www.pinterest.com/",
};

export function buildDock(dock: HTMLElement): void {
  layout.forEach((group, gi) => {
    if (gi > 0) dock.append(h("i", "dock__sep"));

    group.forEach((id) => {
      const href = links[id];
      const item = href
        ? h("a", `dock__item app-${id}`)
        : h("span", `dock__item app-${id}`);

      item.innerHTML = apps[id].html;
      item.setAttribute("aria-label", apps[id].label);
      item.setAttribute("data-tooltip", apps[id].label);
      item.setAttribute("role", href ? "link" : "img");

      if (item instanceof HTMLAnchorElement && href) {
        item.href = href;
        if (href.startsWith("http")) {
          item.target = "_blank";
          item.rel = "noopener noreferrer";
        }
      }

      item.addEventListener("click", () => {
        item.classList.remove("is-bouncing");
        void item.offsetWidth;
        item.classList.add("is-bouncing");
      });

      item.addEventListener("animationend", () => {
        item.classList.remove("is-bouncing");
      });

      dock.append(item);
    });
  });

  /* macOS-style magnification */
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const MAX = 0.55;
  const RANGE = 110;

  const items = (): NodeListOf<HTMLElement> =>
    dock.querySelectorAll<HTMLElement>(".dock__item");

  dock.addEventListener("mousemove", (e) => {
    items().forEach((it) => {
      if (it.classList.contains("is-bouncing")) return;

      const r = it.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const scale = 1 + MAX * Math.max(0, 1 - d / RANGE) ** 2;

      it.style.transform = `scale(${scale})`;
    });
  });

  dock.addEventListener("mouseleave", () => {
    items().forEach((it) => {
      it.style.transform = "";
    });
  });
}
