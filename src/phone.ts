import "./phone.css";
import { site, projects } from "./projects";
import type { Project } from "./projects";
import { renderStory } from "./window";
import { apps, links, iconFiles } from "./dock";
import type { AppId } from "./dock";
import { openApp } from "./appwindows";
import { asset, h, media } from "./utils";

/* EDIT HERE */
const DOCK_APPS: AppId[] = ["notes", "linkedin", "gmail", "photos"];   // the four icons in the bottom dock
const FOLDER_NAME = "Extras";
const FOLDER_APPS: AppId[] = [                                         // everything else lives in the folder
  "indesign", "photoshop", "illustrator", "caution",
  "vscode", "spotify", "pinterest", "trash",
];
const ROW_H = 118;       // px per row of icons (raise it for more breathing room, fewer rows per page)
const PAGE_TOP = 28;     // px of space above the first row

/** Puts your PNG icon in `el` if you listed one in dock.ts, otherwise the drawn icon. */
function fillIcon(el: HTMLElement, id: AppId): void {
  const file = iconFiles[id];
  if (file) {
    const im = new Image();
    im.src = asset(file);
    im.alt = "";
    im.draggable = false;
    el.append(im);
  } else {
    el.innerHTML = apps[id].html;
  }
}

export function mountPhone(): { closeApp: () => void } {
  const root = h("div", "phone");
  root.style.backgroundImage = `url("${asset(site.background)}")`;

  /* ---------- a project opened full-screen ---------- */
  let proj: HTMLElement | null = null;

  const closeProject = (): void => {
    if (!proj) return;
    const s = proj;
    proj = null;
    s.classList.remove("is-open");
    setTimeout(() => s.remove(), 350);
  };

  const openProject = (p: Project, seed: number, from: HTMLElement): void => {
    if (proj || folder) return;
    const s = h("div", "pscreen");
    const r = from.getBoundingClientRect();
    s.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;

    const bar = h("div", "pscreen__bar");
    const back = h("button", "pscreen__back", "‹ Home");
    back.addEventListener("click", closeProject);
    bar.append(back);

    const body = h("div", "pscreen__body");
    if (p.sections?.length) {
      body.append(renderStory(p, seed));
    } else {
      const files: (string | undefined)[] = p.images?.length ? p.images : [p.cover];
      files.forEach((f, i) => body.append(media(p.title, f, seed + i)));
    }

    const home = h("button", "pscreen__home");
    home.setAttribute("aria-label", "Home");
    home.addEventListener("click", closeProject);

    s.append(bar, body, home);
    root.append(s);
    proj = s;
    requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add("is-open")));
  };

  /* ---------- the folder ---------- */
  let folder: HTMLElement | null = null;

  const closeFolder = (): void => {
    if (!folder) return;
    const f = folder;
    folder = null;
    f.classList.remove("is-open");
    setTimeout(() => f.remove(), 300);
  };

  const openFolder = (): void => {
    if (folder || proj) return;
    const f = h("div", "pfolder");
    const box = h("div", "pfolder__box");
    const grid = h("div", "pfolder__grid");
    FOLDER_APPS.forEach((id) => grid.append(appTile(id, true)));
    box.append(h("div", "pfolder__name", FOLDER_NAME), grid);
    f.append(box);
    f.addEventListener("click", (e) => {            // tap the backdrop, or launch an app: folder closes
      const t = e.target as HTMLElement;
      if (t === f || t.closest(".papp")) closeFolder();
    });
    root.append(f);
    folder = f;
    requestAnimationFrame(() => requestAnimationFrame(() => f.classList.add("is-open")));
  };

  /* ---------- tiles ---------- */
  function appTile(id: AppId, label: boolean): HTMLElement {
    const href = links[id];
    const cls = `papp papp--${id}`;
    const el: HTMLElement = href ? h("a", cls) : h("button", cls);
    const icon = h("span", iconFiles[id] ? "papp__icon papp__icon--img" : "papp__icon");
    fillIcon(icon, id);
    el.append(icon);
    if (label) el.append(h("span", "papp__label", apps[id].label));
    el.setAttribute("aria-label", apps[id].label);
    if (href) {
      const a = el as HTMLAnchorElement;
      a.href = href;
      if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
    } else {
      el.addEventListener("click", () => openApp(id));
    }
    return el;
  }

  function projectTile(p: Project, i: number): HTMLElement {
    const el = h("button", "papp");
    const icon = h("span", "papp__icon");
    icon.append(media(p.title, p.cover ?? p.images?.[0], i));
    el.append(icon, h("span", "papp__label", p.title));
    el.setAttribute("aria-label", p.title);
    el.addEventListener("click", () => openProject(p, i, el));
    return el;
  }

  function folderTile(): HTMLElement {
    const el = h("button", "papp papp--folder");
    const icon = h("span", "papp__icon papp__icon--folder");
    FOLDER_APPS.slice(0, 9).forEach((id) => {
      const mini = h("span", "papp__mini");
      fillIcon(mini, id);
      icon.append(mini);
    });
    el.append(icon, h("span", "papp__label", FOLDER_NAME));
    el.setAttribute("aria-label", FOLDER_NAME);
    el.addEventListener("click", openFolder);
    return el;
  }

  /* ---------- home screen pages ---------- */
  const pager = h("div", "phone__pages");
  const dots = h("div", "phone__dots");
  const dock = h("div", "phone__dock");
  DOCK_APPS.forEach((id) => dock.append(appTile(id, false)));

  let pageIdx = 0;
  let lastKey = "";

  const updateDots = (): void => {
    pageIdx = Math.round(pager.scrollLeft / (pager.clientWidth || 1));
    dots.querySelectorAll(".phone__dot").forEach((d, k) => d.classList.toggle("is-on", k === pageIdx));
  };

  const rebuild = (): void => {
    const w = pager.clientWidth, ht = pager.clientHeight;
    if (!w || !ht) return;                                   // hidden (desktop mode)
    const cols = Math.max(4, Math.min(8, Math.floor(w / 96)));
    const rows = Math.max(1, Math.floor((ht - PAGE_TOP) / ROW_H));
    const key = `${cols}x${rows}:${projects.length}`;
    if (key === lastKey) return;
    lastKey = key;

    const keep = pageIdx;
    const makers: (() => HTMLElement)[] = [
      ...projects.map((p, i) => () => projectTile(p, i)),
      folderTile,
    ];
    const per = cols * rows;
    const count = Math.ceil(makers.length / per);

    pager.replaceChildren();
    dots.replaceChildren();
    for (let n = 0; n < count; n++) {
      const page = h("div", "phone__page");
      page.style.setProperty("--cols", String(cols));
      makers.slice(n * per, (n + 1) * per).forEach((mk) => page.append(mk()));
      pager.append(page);

      const dot = h("button", "phone__dot");
      dot.setAttribute("aria-label", `Page ${n + 1}`);
      dot.addEventListener("click", () => pager.scrollTo({ left: n * pager.clientWidth, behavior: "smooth" }));
      dots.append(dot);
    }
    dots.hidden = count <= 1;
    pager.scrollLeft = Math.min(keep, count - 1) * w;
    updateDots();
  };

  pager.addEventListener("scroll", updateDots, { passive: true });

  root.append(pager, dots, dock);
  document.body.append(root);
  new ResizeObserver(rebuild).observe(pager);
  rebuild();

  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (folder) closeFolder(); else closeProject();
  });

  return { closeApp: () => { closeFolder(); closeProject(); } };
}