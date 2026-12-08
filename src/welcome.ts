import "./welcome.css";
import { site } from "./projects";
import { asset, h } from "./utils";

const TEXT = "welcome";
const WRITE_MS = 3200;     // keep in sync with the CSS animation duration
const START_DELAY = 500;   // pause before the pen starts
const HOLD_MS = 900;       // how long the finished word stays on screen
const FADE_MS = 1000;      // keep in sync with the CSS opacity transition

export const welcomeDone: Promise<void> = new Promise((resolve) => {
  const root = h("div", "welcome");
  const bg = h("div", "welcome__bg");
  bg.style.backgroundImage = `url("${asset(site.background)}")`;
  const word = h("div", "welcome__word", TEXT);
  root.append(bg, word);
  document.body.append(root);

  let finished = false;
  const leave = (): void => {
    if (finished) return;
    finished = true;
    root.classList.add("is-leaving");
    resolve();                                   // lets the icons pop in as it fades
    setTimeout(() => root.remove(), FADE_MS + 100);
  };

  // wait for the cursive font so the word never flashes in a fallback font
  const fontReady = document.fonts?.load('1em "Allura"').catch(() => undefined) ?? Promise.resolve();
  Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(() => {
    setTimeout(() => root.classList.add("is-writing"), START_DELAY);
    setTimeout(leave, START_DELAY + WRITE_MS + HOLD_MS);
  });

  // click or any key skips it
  root.addEventListener("pointerdown", leave);
  addEventListener("keydown", leave, { once: true });
});