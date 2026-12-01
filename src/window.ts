import "./windows.css";
import "./sections.css";
/*import "./getinfo.css"; */
import { site } from "./projects";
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


function linkRow(p: Project): HTMLElement | null {
  const links: [string, string][] = [];
  if (p.link) links.push(["Visit project", p.link]);
  if (p.deck) {
    const href = p.deck.startsWith("http") ? p.deck : `${import.meta.env.BASE_URL}${p.deck}`;
    links.push(["View full process book (PDF)", href]);
  }
  if (!links.length) return null;
  const row = h("div", "links");
  links.forEach(([label, href]) => {
    const a = h("a", "win__link", label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    row.append(a);
  });
  return row;
}

function disclosure(title: string): { root: HTMLDetailsElement; body: HTMLElement } {
  const root = h("details", "gi__sec");
  root.open = true;
  root.append(h("summary", "gi__sum", title));
  const body = h("div", "gi__body");
  root.append(body);
  return { root, body };
}

function textBox(paras: string[]): HTMLElement {
  const box = h("div", "gi__box");
  paras.forEach((t) => box.append(h("p", "gi__p", t)));
  return box;
}

function renderStory(p: Project, seed: number): HTMLElement {
  const wrap = h("div", "gi");

  const head = h("div", "gi__head");
  const icon = h("div", "gi__icon");
  icon.append(media(p.title, p.cover ?? p.images?.[0], seed));
  const names = h("div", "gi__names");
  names.append(h("div", "gi__title", p.title), h("div", "gi__author", site.title));
  head.append(icon, names);
  wrap.append(head);

  const preview = disclosure("Preview:");
  const hero = h("figure", "gi__hero");
  hero.append(media(p.title, p.images?.[0] ?? p.cover, seed));
  preview.body.append(hero);
  if (p.description) preview.body.append(textBox([p.description]));
  wrap.append(preview.root);

  if (p.meta) {
    const d = disclosure("Details:");
    const row = h("p", "gi__row");
    row.append(h("span", "gi__label", "Type:"), document.createTextNode(p.meta.split(" · ").join(" > ")));
    d.body.append(row);
    wrap.append(d.root);
  }

  (p.sections ?? []).forEach((sec, si) => {
    const d = disclosure(`${sec.heading}:`);
    const paras = Array.isArray(sec.text) ? sec.text : sec.text ? [sec.text] : [];
    if (paras.length) d.body.append(textBox(paras));
    if (sec.images?.length) {
      const g = h("div", `story__images cols-${Math.min(sec.images.length, 3)}`);
      sec.images.forEach((f, i) => {
        const fig = h("figure");
        fig.append(media(p.title, f, seed + si * 3 + i));
        g.append(fig);
      });
      d.body.append(g);
    }
    wrap.append(d.root);
  });

  const links = linkRow(p);
  if (links) wrap.append(links);
  return wrap;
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
  if (p.sections?.length) {
    const min = h("button", "win__dot win__dot--min");
    min.title = "Collapse all";
    min.setAttribute("aria-label", "Collapse all sections");
    const max = h("button", "win__dot win__dot--max");
    max.title = "Expand all";
    max.setAttribute("aria-label", "Expand all sections");
    const setAll = (open: boolean): void => {
      w.querySelectorAll<HTMLDetailsElement>("details").forEach((d) => { d.open = open; });
    };
    min.addEventListener("click", () => setAll(false));
    max.addEventListener("click", () => setAll(true));
    bar.append(close, min, max, h("span", "win__title", `Information about: ${p.title}`));
  } else {
    bar.append(close, h("span", "win__title", p.title));
  }

  const body = h("div", "win__body");
  if (p.sections?.length) {
    w.classList.add("win--story");
    body.append(renderStory(p, seed));
  } else {
    const files: (string | undefined)[] = p.images?.length ? p.images : [p.cover];
    files.forEach((f, i) => body.append(media(p.title, f, seed + i)));
    const links = linkRow(p);
    if (p.description || links) {
      const text = h("div", "win__text");
      if (p.description) text.append(h("p", "", p.description));
      if (links) text.append(links);
      body.append(text);
    }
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
    if ((e.target as HTMLElement).closest(".win__close, .win__dot")) return;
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
