import "./phone.css";
import { site, projects } from "./projects";
import type { Project } from "./projects";
import { renderStory } from "./window";
import { apps, links, iconFiles } from "./dock";
import type { AppId } from "./dock";
import { openApp } from "./appwindows";
import { asset, h, media } from "./utils";

/* EDIT HERE: which extra apps sit in the grid after your projects,
   and which four live in the phone dock at the bottom. */
const GRID_APPS: AppId[] = ["notes", "photos", "vscode"];
const DOCK_APPS: AppId[] = ["linkedin", "pinterest", "gmail", "spotify"];

const signalSvg = `<svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><g fill="#fff"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></g></svg>`;
const batterySvg = `<svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="#fff" opacity=".5"/><rect x="2" y="2" width="19" height="9" rx="2" fill="#fff"/><path d="M24 4.5v4c1-.3 1.8-1.1 1.8-2s-.8-1.7-1.8-2z" fill="#fff" opacity=".5"/></svg>`;

export function mountPhone(): { closeApp: () => void } {
  const root = h("div", "phone");
  const screen = h("div", "phone__screen");
  screen.style.backgroundImage = `url("${asset(site.background)}")`;
  root.append(screen);

  /* status bar */
  const status = h("div", "phone__status");
  const time = h("span", "phone__time");
  const tick = (): void => {
    time.textContent = new Date()
      .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
      .replace(/\s?[AP]M/i, "");
  };
  tick();
  setInterval(tick, 15000);
  const right = h("span", "phone__sys");
  right.innerHTML = signalSvg + batterySvg;
  status.append(time, right);

  /* app screen (a project opened full-screen) */
  let open: HTMLElement | null = null;

  const closeApp = (): void => {
    if (!open) return;
    const s = open;
    open = null;
    s.classList.remove("is-open");
    setTimeout(() => s.remove(), 350);
  };

  const openProject = (p: Project, seed: number, from: HTMLElement): void => {
    if (open) return;
    const s = h("div", "pscreen");
    const r = from.getBoundingClientRect();
    s.style.transformOrigin = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`;

    const bar = h("div", "pscreen__bar");
    const back = h("button", "pscreen__back", "‹ Home");
    back.addEventListener("click", closeApp);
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
    home.addEventListener("click", closeApp);

    s.append(bar, body, home);
    screen.append(s);
    open = s;
    requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add("is-open")));
  };

  /* tiles */
  const appTile = (id: AppId, label: boolean): HTMLElement => {
    const href = links[id];
    const cls = `papp papp--${id}`;
    const el: HTMLElement = href ? h("a", cls) : h("button", cls);
    const file = iconFiles[id];                       // your PNG if you listed one in dock.ts
    const icon = h("span", file ? "papp__icon papp__icon--img" : "papp__icon");
    if (file) {
      const im = new Image();
      im.src = asset(file);
      im.alt = "";
      im.draggable = false;
      icon.append(im);
    } else {
      icon.innerHTML = apps[id].html;
    }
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
  };

  const projectTile = (p: Project, i: number): HTMLElement => {
    const el = h("button", "papp");
    const icon = h("span", "papp__icon");
    icon.append(media(p.title, p.cover ?? p.images?.[0], i));
    el.append(icon, h("span", "papp__label", p.title));
    el.setAttribute("aria-label", p.title);
    el.addEventListener("click", () => openProject(p, i, el));
    return el;
  };

  const grid = h("div", "phone__grid");
  projects.forEach((p, i) => grid.append(projectTile(p, i)));
  GRID_APPS.forEach((id) => grid.append(appTile(id, true)));

  const dock = h("div", "phone__dock");
  DOCK_APPS.forEach((id) => dock.append(appTile(id, false)));

  screen.append(status, grid, dock);
  document.body.append(root);

  addEventListener("keydown", (e) => { if (e.key === "Escape") closeApp(); });
  return { closeApp };
}