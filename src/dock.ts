export type AppId =
  | "indesign"
  | "photoshop"
  | "illustrator"
  | "caution"
  | "notes"
  | "photos"
  | "vscode"
  | "spotify"
  | "linkedin"
  | "pinterest"
  | "gmail"
  | "trash";
  
const svg = (inner: string): string =>
  `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;

const apps: Record<AppId, { label: string; html: string }> = {
  indesign: {
    label: "Adobe InDesign",
    html: svg(`
      <rect width="100" height="100" rx="17" fill="#49021f"/>
      <text x="50" y="65" text-anchor="middle" fill="#ff3d7f"
        font-size="46" font-weight="600" font-family="Arial">Id</text>
    `),
  },

  photoshop: {
    label: "Adobe Photoshop",
    html: svg(`
      <rect width="100" height="100" rx="17" fill="#001e36"/>
      <text x="50" y="65" text-anchor="middle" fill="#31a8ff"
        font-size="46" font-weight="600" font-family="Arial">Ps</text>
    `),
  },

  illustrator: {
    label: "Adobe Illustrator",
    html: svg(`
      <rect width="100" height="100" rx="17" fill="#330000"/>
      <text x="50" y="65" text-anchor="middle" fill="#ff9a00"
        font-size="46" font-weight="600" font-family="Arial">Ai</text>
    `),
  },

  caution: {
    label: "Caution",
    html: svg(`
      <path d="M50 7 96 87Q100 95 90 95H10Q0 95 4 87Z"
        fill="#ffcf33" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
      <path d="M50 30V61" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <circle cx="50" cy="76" r="5" fill="#fff"/>
    `),
  },

  notes: {
    label: "Notes",
    html: svg(`
      <rect width="100" height="100" rx="18" fill="#fff"/>
      <path d="M0 18Q0 0 18 0H82Q100 0 100 18V32H0Z" fill="#ffd43b"/>
      <path d="M15 42H85M15 53H85M15 64H85M15 75H85"
        stroke="#d7d7d7" stroke-width="2"/>
      <path d="M15 86H62" stroke="#d7d7d7" stroke-width="2"/>
    `),
  },

  photos: {
    label: "Photos",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#fff"/>
      <g transform="translate(50 50)">
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#ff453a"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#ff9f0a" transform="rotate(45)"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#ffd60a" transform="rotate(90)"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#30d158" transform="rotate(135)"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#00c7be" transform="rotate(180)"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#0a84ff" transform="rotate(225)"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#bf5af2" transform="rotate(270)"/>
        <ellipse cx="0" cy="-20" rx="12" ry="22" fill="#ff375f" transform="rotate(315)"/>
        <circle r="9" fill="#fff" opacity=".8"/>
      </g>
    `),
  },

  vscode: {
    label: "Visual Studio Code",
    html: svg(`
      <rect width="100" height="100" rx="19" fill="#fff"/>
      <path d="M69 9 94 21V79L69 91 27 56 13 68 5 62V38L13 32 27 44Z"
        fill="#007acc"/>
      <path d="M69 9V91L94 79V21Z" fill="#0098e6"/>
      <path d="M27 44 69 9V30L43 50 69 70V91L27 56 13 68 5 62V38L13 32Z"
        fill="#0065a9"/>
    `),
  },

  spotify: {
    label: "Spotify",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#191414"/>
      <circle cx="50" cy="50" r="39" fill="#1ed760"/>
      <g fill="none" stroke="#191414" stroke-linecap="round">
        <path d="M25 38Q51 27 76 41" stroke-width="7"/>
        <path d="M29 51Q51 42 72 54" stroke-width="6"/>
        <path d="M33 64Q51 57 68 67" stroke-width="5"/>
      </g>
    `),
  },

  linkedin: {
    label: "LinkedIn",
    html: svg(`
      <rect width="100" height="100" rx="18" fill="#0a66c2"/>
      <circle cx="24" cy="27" r="7" fill="#fff"/>
      <path d="M17 42H31V83H17Z" fill="#fff"/>
      <path d="M39 42H53V48Q59 39 70 40Q86 40 86 60V83H71V62Q71 52 63 52Q54 52 54 63V83H39Z"
        fill="#fff"/>
    `),
  },

  pinterest: {
    label: "Pinterest",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#fff"/>
      <circle cx="50" cy="50" r="43" fill="#e60023"/>
      <path d="M45 76 53 48Q55 38 64 38Q77 38 71 54Q67 67 56 63"
        fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>
      <path d="M44 59 35 88" fill="none" stroke="#fff"
        stroke-width="9" stroke-linecap="round"/>
    `),
  },

  gmail: {
    label: "Gmail",
    html: svg(`
      <rect width="100" height="100" rx="20" fill="#fff"/>
      <path d="M14 78V27Q14 18 23 24L50 45 77 24Q86 18 86 27V78"
        fill="none" stroke="#ea4335" stroke-width="12" stroke-linejoin="round"/>
      <path d="M14 34V78" stroke="#4285f4" stroke-width="12"/>
      <path d="M86 34V78" stroke="#34a853" stroke-width="12"/>
      <path d="M14 78H29" stroke="#4285f4" stroke-width="12"/>
      <path d="M71 78H86" stroke="#34a853" stroke-width="12"/>
    `),
  },

  trash: {
    label: "Trash",
    html: svg(`
      <path d="M29 23 36 8H64L71 23Z" fill="#f8f8f8"
        stroke="#b8b8be" stroke-width="2"/>
      <path d="M20 27H80L73 89Q72 94 66 94H34Q28 94 27 89Z"
        fill="#e5e5e9" stroke="#b0b0b7" stroke-width="2"/>
      <ellipse cx="50" cy="27" rx="30" ry="5"
        fill="#d5d5da" stroke="#a5a5ad" stroke-width="2"/>
      <path d="M36 37 39 87M50 37V89M64 37 61 87"
        stroke="#b0b0b7" stroke-width="2"/>
    `),
  },
};
