const base = import.meta.env.BASE_URL;

export const asset = (file: string): string => `${base}images/${file}`;

export const slug = (s: string): string =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Small helper to create an element (uses textContent, so titles are safe). */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K, className = "", text = ""
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text) e.textContent = text;
  return e;
}

/** An <img> if a file is given, otherwise a gradient placeholder. */
export function media(title: string, file: string | undefined, seed: number): HTMLElement {
  if (file) {
    const img = new Image();
    img.src = asset(file);
    img.alt = title;
    img.draggable = false;
    return img;
  }
  const d = h("div");
  const hue = (seed * 47) % 360;
  d.style.background = `linear-gradient(${150 + seed * 20}deg, hsl(${hue} 15% 78%), hsl(${(hue + 40) % 360} 20% 55%))`;
  return d;
}
