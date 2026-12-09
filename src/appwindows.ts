import "./appwindows.css";
import type { AppId } from "./dock";
import { asset, h } from "./utils";

/* =====================================================
   EDIT HERE: popup text for the dock icons
   kind: "error" (yellow caution triangle) or "info" (blue i)
   ===================================================== */
interface Alert { title: string; heading: string; message: string; kind: "error" | "info"; }

const FUNNY = "Funny error message coming soon.";
const alerts: Partial<Record<AppId, Alert>> = {
  indesign:    { title: "Adobe InDesign",    heading: "Disk full",          message: "You have run out of disk space.", kind: "error" },
  photoshop:   { title: "Adobe Photoshop",   heading: "Scratch disks full", message: "Your scratch disks are full. Try deleting 400 layers.", kind: "error" },
  illustrator: { title: "Adobe Illustrator", heading: "Something went wrong", message: FUNNY, kind: "error",  },
  caution:     { title: "Caution",           heading: "Something went wrong", message: "Force quit some apps.", kind: "error" },
  trash:       { title: "Trash",             heading: "Something went wrong", message: "Why'd you want to look in here", kind: "error" },
  vscode:      { title: "Visual Studio Code", heading: "Under construction", message: "Coding projects in the works.", kind: "info" },
};

/* EDIT HERE: your notes. First line = the note's title (like Apple Notes). */
const DAY = 86400000;
const seedNotes: { when: Date; text: string }[] = [
  { when: new Date(), text: "Welcome\nTo my portfolio. I hope you enjoy browsing!" },
  { when: new Date(Date.now() - 2 * DAY), text: "Things I'm into\nFilm photography\nThrifting\nMatcha\nClimbing" },
  { when: new Date(Date.now() - 9 * DAY), text: "About Me\nHi, I'm Margo Burbank I am originally from Memphis, Tenneessee, and currently am a senior at Chapman University. I'm majoring in Computer science and minoring in electrical engineering and graphic design. My passions for technology and art come together in my combination of different majors and minors." },
];

/* EDIT HERE: gallery photos. Put files in public/images/gallery/ and list them:
   { file: "hike.jpg", caption: "Mt. Tam" }
   While this list is empty, placeholder tiles are shown. */
const gallery: { file: string; caption?: string }[] = [
  { file: "gallery scion.jpg", caption: "An acrylic painting of a Scion FR-S from different perspectives for my art portfolio: Roots." },
  { file: "gallery take root.jpg", caption: "A mixed media piece for my portfolio: Roots" },
];
/* ===================================================== */

const icons = {
  error: `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,14 90,84 10,84" fill="#ffc72c" stroke="#e0a000" stroke-width="6" stroke-linejoin="round"/><path d="M50 40V62" stroke="#3a2a00" stroke-width="8" stroke-linecap="round"/><circle cx="50" cy="73" r="5" fill="#3a2a00"/></svg>`,
  info: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="#2a8cff"/><circle cx="50" cy="31" r="5.5" fill="#fff"/><path d="M50 44V70" stroke="#fff" stroke-width="9" stroke-linecap="round"/></svg>`,
};
const folderSvg = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="#c8961a" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const composeSvg = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z M13 7l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;

const wins = new Map<string, HTMLElement>();
let z = 3000;
const front = (w: HTMLElement): void => { w.style.zIndex = String(++z); };

function closeWin(id: string): void {
  const w = wins.get(id);
  if (!w) return;
  wins.delete(id);
  w.classList.remove("is-open");
  setTimeout(() => w.remove(), 250);
}

function drag(w: HTMLElement, bar: HTMLElement): void {
  let sx = 0, sy = 0, ox = 0, oy = 0, on = false;
  bar.addEventListener("pointerdown", (e) => {
    if ((e.target as HTMLElement).closest(".xw__close")) return;
    bar.setPointerCapture(e.pointerId);
    on = true;
    sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop;
  });
  bar.addEventListener("pointermove", (e) => {
    if (!on) return;
    w.style.left = `${Math.min(innerWidth - 80, Math.max(80 - w.offsetWidth, ox + e.clientX - sx))}px`;
    w.style.top = `${Math.min(innerHeight - 40, Math.max(0, oy + e.clientY - sy))}px`;
  });
  bar.addEventListener("pointerup", () => { on = false; });
}

/** Builds a window frame. Fill `body`, then call show(). */
function frame(id: string, cls: string, title: string): { w: HTMLElement; body: HTMLElement; show: () => void } {
  const w = h("div", `xw ${cls}`);
  const bar = h("div", "xw__bar");
  const close = h("button", "xw__close");
  close.setAttribute("aria-label", "Close");
  bar.append(close, h("span", "xw__title", title));
  const body = h("div", "xw__body");
  w.append(bar, body);

  const show = (): void => {
    document.body.append(w);
    const off = (wins.size % 6) * 24 - 50;
    w.style.left = `${Math.max(0, (innerWidth - w.offsetWidth) / 2 + off)}px`;
    w.style.top = `${Math.max(0, (innerHeight - w.offsetHeight) / 2 + off - 30)}px`;
    wins.set(id, w);
    front(w);
    requestAnimationFrame(() => w.classList.add("is-open"));
    w.addEventListener("pointerdown", () => front(w), true);
    close.addEventListener("click", () => closeWin(id));
    drag(w, bar);
  };
  return { w, body, show };
}

/* ---------- error / info popup ---------- */
function openAlert(id: AppId, a: Alert): void {
  const f = frame(`alert-${id}`, "xw--alert", a.title);
  const icon = h("div", "xa__icon");
  icon.innerHTML = icons[a.kind];
  const text = h("div", "xa__text");
  text.append(h("div", "xa__heading", a.heading), h("div", "xa__msg", a.message));
  const ok = h("button", "xa__ok", "OK");
  ok.addEventListener("click", () => closeWin(`alert-${id}`));
  const row = h("div", "xa__row");
  row.append(icon, text);
  f.body.append(row, ok);
  f.show();
}

/* ---------- Notes (Apple Notes look) ---------- */
function buildNotes(body: HTMLElement): void {
  const notes = seedNotes;          // read-only: the notes come straight from the list above
  let cur = 0, q = "";

  const lines = (t: string): string[] => t.split("\n");
  const titleOf = (t: string): string => lines(t)[0].trim() || "Untitled";
  const previewOf = (t: string): string => lines(t).slice(1).find((l) => l.trim()) ?? "No additional text";
  const short = (d: Date): string =>
    d.toDateString() === new Date().toDateString()
      ? d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      : d.toLocaleDateString("en-US", { month: "numeric", day: "numeric", year: "2-digit" });
  const long = (d: Date): string =>
    d.toLocaleString("en-US", { month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });

  const root = h("div", "xn");

  const side = h("div", "xn__side");
  side.append(h("div", "xn__sidehead", "iCloud"));
  const folder = h("div", "xn__folder is-on");
  const folderCount = h("span", "xn__count");
  const folderIcon = h("span", "xn__ficon");
  folderIcon.innerHTML = folderSvg;
  folder.append(folderIcon, h("span", "xn__fname", "Notes"), folderCount);
  side.append(folder);

  const mid = h("div", "xn__mid");
  const tools = h("div", "xn__tools");
  const search = h("input", "xn__search");
  search.type = "search";
  search.placeholder = "Search";
  tools.append(search);                       // no "new note" button
  const list = h("div", "xn__list");
  mid.append(tools, list);

  const pane = h("div", "xn__pane");
  const date = h("div", "xn__date");
  const editor = h("div", "xn__editor");      // not editable: text can be selected and copied only
  pane.append(date, editor);

  root.append(side, mid, pane);
  body.append(root);

  const renderList = (): void => {
    list.replaceChildren();
    folderCount.textContent = String(notes.length);
    notes.forEach((n, i) => {
      if (q && !n.text.toLowerCase().includes(q)) return;
      const item = h("div", `xn__item${i === cur ? " is-on" : ""}`);
      const row = h("div", "xn__row");
      row.append(h("span", "xn__when", short(n.when)), h("span", "xn__prev", previewOf(n.text)));
      item.append(h("div", "xn__ititle", titleOf(n.text)), row);
      item.addEventListener("click", () => { cur = i; renderList(); renderEditor(); });
      list.append(item);
    });
  };

  const renderEditor = (): void => {
    const n = notes[cur];
    date.textContent = n ? long(n.when) : "";
    editor.replaceChildren(...(n ? lines(n.text) : []).map((l) => {
      const d = document.createElement("div");
      if (l) d.textContent = l; else d.append(document.createElement("br"));
      return d;
    }));
  };

  search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); renderList(); });

  renderList();
  renderEditor();
}

function openNotes(): void {
  const f = frame("notes", "xw--notes", "Notes");
  buildNotes(f.body);
  f.show();
}

/* ---------- Gallery (Photos app look) ---------- */
function openGallery(): void {
  const f = frame("photos", "xw--gallery", "Gallery");
  const items = gallery.length
    ? gallery
    : Array.from({ length: 12 }, (_, i) => ({ file: "", caption: `Photo ${i + 1}` }));

  const tile = (it: { file: string; caption?: string }, i: number): HTMLElement => {
    if (it.file) {
      const img = new Image();
      img.src = asset(`gallery/${it.file}`);
      img.alt = it.caption ?? "";
      img.loading = "lazy";
      img.draggable = false;
      return img;
    }
    const d = h("div", "xg__ph");
    const hue = (i * 47) % 360;
    d.style.background = `linear-gradient(${150 + i * 20}deg, hsl(${hue} 15% 78%), hsl(${(hue + 40) % 360} 20% 55%))`;
    return d;
  };

  const head = h("div", "xg__head");
  head.append(h("div", "xg__title", "Gallery"), h("div", "xg__count", `${items.length} Photos`));

  const grid = h("div", "xg__grid");
  const view = h("div", "xg__view");
  view.hidden = true;

  items.forEach((it, i) => {
    const cell = h("button", "xg__cell");
    cell.append(tile(it, i));
    cell.addEventListener("click", () => {
      const back = h("button", "xg__back", "‹ Back");
      back.addEventListener("click", () => { view.hidden = true; });
      const big = h("div", "xg__big");
      big.append(tile(it, i));
      view.replaceChildren(back, big, h("div", "xg__cap", it.caption ?? ""));
      view.hidden = false;
    });
    grid.append(cell);
  });

  f.body.append(head, grid, view);
  f.show();
}

/* ---------- public ---------- */
export function hasWindow(id: AppId): boolean {
  return id in alerts || id === "notes" || id === "photos";
}

export function openApp(id: AppId): void {
  const key = id === "notes" ? "notes" : id === "photos" ? "photos" : `alert-${id}`;
  const existing = wins.get(key);
  if (existing) { front(existing); return; }

  if (id === "notes") openNotes();
  else if (id === "photos") openGallery();
  else { const a = alerts[id]; if (a) openAlert(id, a); }
}