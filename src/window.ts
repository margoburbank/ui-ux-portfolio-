import "./windows.css";
import type { Project } from "./projects";
import { h, media, slug } from "./utils";

const CASCADE = 28;                       // px each new window is offset from the last
const openWins = new Map<string, HTMLElement>();
let zCounter = 2000;
let active: HTMLElement | null = null;

function focusWin(w: HTMLElement): void {
  active?.classList.remove("is-active");
  active = w;
  w.classList.add("is-active");
  w.style.zIndex = String(++zCounter);
}

function closeById(id: string): void {
  const w = openWins.get(id);
  if (!w) return;
  openWins.delete(id);
  w.style.transition = "opacity .25s";
  w.classList.remove("is-open");
  setTimeout(() => w.remove(), 300);

  if (active === w) {                      // hand focus to the next window down
    active = null;
    const next = [...openWins.values()].sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
    if (next) focusWin(next);
  }
}

/** Closes the front window only. */
export function closeWindow(): void {
  const id = active?.dataset.id;
  if (id) closeById(id);
}

export function openWindow(p: Project, seed: number, _z?: number): void {
  const id = slug(p.title);

  const existing = openWins.get(id);       // already open? just bring it forward
  if (existing) { focusWin(existing); return; }

  const w = h("div", "win");
  w.dataset.id = id;
  const step = (openWins.size % 8) * CASCADE;
  w.style.setProperty("--ox", `${step - 60}px`);
  w.style.setProperty("--oy", `${step - 60}px`);

  const bar = h("div", "win__bar");
  const close = h("button", "win__close");
  close.setAttribute("aria-label", "Close");
  bar.append(close, h("span", "win__title", p.title));

  const body = h("div", "win__body");
  const files: (string | undefined)[] = p.images?.length ? p.images : [p.cover];
  files.forEach((f, i) => body.append(media(p.title, f, seed + i)));

  if (p.description || p.link) {
    const text = h("div", "win__text");
    if (p.description) text.append(h("p", "", p.description));
    if (p.link) {
      const a = h("a", "win__link", "Visit project");
      a.href = p.link;
      a.target = "_blank";
      a.rel = "noopener";
      text.append(a);
    }
    body.append(text);
  }

  w.append(bar, body);
  document.body.append(w);
  openWins.set(id, w);
  focusWin(w);
  requestAnimationFrame(() => w.classList.add("is-open"));

  w.addEventListener("pointerdown", () => focusWin(w), true);   // click anywhere on it = bring to front
  close.addEventListener("click", () => closeById(id));
  makeDraggable(w, bar);
}

function makeDraggable(w: HTMLElement, bar: HTMLElement): void {
  let sx = 0, sy = 0, ox = 0, oy = 0, on = false;
  bar.addEventListener("pointerdown", (e) => {
    if ((e.target as HTMLElement).closest(".win__close")) return;
    bar.setPointerCapture(e.pointerId);
    on = true;
    const r = w.getBoundingClientRect();
    w.style.transition = "none";
    w.style.transform = "none";            // switch from centred to pixel position
    w.style.left = `${r.left}px`;
    w.style.top = `${r.top}px`;
    sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
  });
  bar.addEventListener("pointermove", (e) => {
    if (!on) return;
    const x = Math.min(innerWidth - 80, Math.max(80 - w.offsetWidth, ox + e.clientX - sx));
    const y = Math.min(innerHeight - 40, Math.max(0, oy + e.clientY - sy));   // keep the title bar reachable
    w.style.left = `${x}px`;
    w.style.top = `${y}px`;
  });
  bar.addEventListener("pointerup", () => { on = false; });
}

addEventListener("keydown", (e) => { if (e.key === "Escape") closeWindow(); });
