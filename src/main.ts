import "./style.css";
import { site, projects, type Project } from "./projects";
import { openWindow } from "./window";
import { asset, h, media, slug } from "./utils";
import { buildDock } from "./dock";
import { mountPhone } from "./phone";
import { welcomeDone } from "./welcome";

const DBL_MS = 350;        // two clicks within this = double click
const MOVE_PX = 5;         // less movement than this = a click, not a drag
const ICON_W = 150, ICON_H = 140, DOCK_H = 100;
const STORE_KEY = "portfolio-layout";

type Layout = Record<string, { x: number; y: number }>;

const desktop = document.getElementById("desktop") as HTMLElement;
const dock = document.getElementById("dock") as HTMLElement;
const bg = document.getElementById("bg") as HTMLElement;

document.title = site.title;
bg.style.backgroundImage = `url("${asset(site.background)}")`;

/* ---------- saved layout (keyed by title, so adding projects never shuffles it) ---------- */
let saved: Layout = {};
try { saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "{}") as Layout; } catch { /* ignore */ }
const persist = (): void => {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(saved)); } catch { /* ignore */ }
};

/* ---------- state ---------- */
let zTop = 10;
let selected: HTMLElement | null = null;
let lastTap: { el: HTMLElement | null; t: number } = { el: null, t: 0 };

function select(el: HTMLElement | null): void {
  selected?.classList.remove("is-selected");
  selected = el;
  if (el) { el.classList.add("is-selected"); el.style.zIndex = String(++zTop); }
}

function place(el: HTMLElement, x: number, y: number): void {
  const maxX = innerWidth - el.offsetWidth;
  const maxY = innerHeight - el.offsetHeight - DOCK_H;
  el.style.left = `${Math.max(0, Math.min(maxX, x))}px`;
  el.style.top = `${Math.max(0, Math.min(maxY, y))}px`;
}

/* ---------- icons ---------- */
function createIcon(p: Project, i: number): void {
  const id = slug(p.title);
  const el = h("div", "icon");
  el.tabIndex = 0;
  el.dataset.id = id;

  const thumb = h("div", "icon__thumb");
  thumb.append(media(p.title, p.cover ?? p.images?.[0], i));
  el.append(thumb, h("div", "icon__label", p.title));
  desktop.append(el);

  // default spot: a spiral around the centre; saved spot wins if it exists
  const a = i * 2.39996, r = Math.sqrt(i + 0.5);
  const pos = saved[id] ?? { x: 0.5 + Math.cos(a) * r * 0.075, y: 0.45 + Math.sin(a) * r * 0.1 };
  place(el, pos.x * innerWidth - ICON_W / 2, pos.y * innerHeight - ICON_H / 2);
  welcomeDone.then(() => setTimeout(() => el.classList.add("is-ready"), 120 + i * 70));   // staggered pop-in on load

  let sx = 0, sy = 0, ox = 0, oy = 0, moved = false;

  el.addEventListener("pointerdown", (e) => {
    el.setPointerCapture(e.pointerId);
    sx = e.clientX; sy = e.clientY; ox = el.offsetLeft; oy = el.offsetTop; moved = false;
    select(el);
  });

  el.addEventListener("pointermove", (e) => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) < MOVE_PX) return;
    moved = true;
    el.classList.add("is-dragging");
    place(el, ox + dx, oy + dy);
  });

  el.addEventListener("pointerup", () => {
    el.classList.remove("is-dragging");
    if (moved) {                                   // a drag never opens anything
      saved[id] = { x: (el.offsetLeft + ICON_W / 2) / innerWidth, y: (el.offsetTop + ICON_H / 2) / innerHeight };
      persist();
      lastTap = { el: null, t: 0 };
      return;
    }
    const now = performance.now();                 // a click: open only on the 2nd quick click
    if (lastTap.el === el && now - lastTap.t < DBL_MS) {
      openWindow(p, i, zTop);
      lastTap = { el: null, t: 0 };
    } else {
      lastTap = { el, t: now };
    }
  });

  el.addEventListener("keydown", (e) => { if (e.key === "Enter") openWindow(p, i, zTop); });
}

projects.forEach(createIcon);

desktop.addEventListener("pointerdown", (e) => { if (e.target === desktop) select(null); });

addEventListener("resize", () => {
  desktop.querySelectorAll<HTMLElement>(".icon").forEach((el) => place(el, el.offsetLeft, el.offsetTop));
});

buildDock(dock);

/* ---------- phone mode: below this width the site becomes a phone home screen ---------- */
const PHONE_MAX = 900;   // px; about the width of the dock, raise or lower to taste
const phone = mountPhone();
const phoneQuery = matchMedia(`(max-width: ${PHONE_MAX}px)`);
const syncPhone = (): void => {
  document.body.classList.toggle("is-phone", phoneQuery.matches);
  if (!phoneQuery.matches) phone.closeApp();
};
phoneQuery.addEventListener("change", syncPhone);
syncPhone();
