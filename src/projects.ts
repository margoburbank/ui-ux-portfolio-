/* =====================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Images live in:  public/images/        (background)
                    public/images/projects/ (project images)
   In this file, just write the file name, e.g. "wtf-cover.jpg".
   ===================================================== */

export interface Section {
  heading: string;                  // e.g. "Overview", "Research", "Process", "Final"
  text?: string | string[];         // one paragraph, or a list of paragraphs
  images?: string[];                // 1-3 images shown in a row
}

export interface Project {
  title: string;            // shown under the icon and in the window title
  cover?: string;           // the small icon image, e.g. "projects/one-cover.jpg"
  images?: string[];        // images shown when opened (falls back to cover)
  description?: string;     // optional text in the opened window
  meta?: string;            // small label above the intro, e.g. "Illustration · Print"
  sections?: Section[];     // story layout: hero image, intro, then these sections
  deck?: string;            // process book path relative to public/, e.g. "images/projects/arizona.pdf"
  link?: string;            // optional "Visit project" button
}

export interface Site {
  title: string;            // browser tab title
  background: string;       // file inside public/images/
  linkedin: string;
  email: string;
  tools: string[];          // decorative dock icons (use [] for none)
}

export const site: Site = {
  title: "Margo Burbank",
  background: "background.JPG",
  linkedin: "https://www.linkedin.com/in/margo-burbank/",
  email: "you@example.com",
  tools: ["Ae", "Ps", "Ai"],
};

/* To add a project: copy one block, paste it at the TOP of the list, edit it. */
export const projects: Project[] = [
  {
    title: "Arizona Tea Ad Series",
    cover: "images/projects/arizona hero.png",          // PDF p.3: the three final ads together
    meta: "Illustration · Print campaign · Student concept project",
    description: "Three illustrated posters celebrating the places Arizona Tea already lives: roller rinks, gas stations, and skate parks.",
    sections: [
      { heading: "Overview", text: "Arizona has barely advertised since 1992. It grew through its packaging and word of mouth, so I made its fans the story. The goal was a trio of print ads that feel like a thank-you to the people and places that built the brand, while staying instantly recognizable as Arizona." },
      { heading: "Research", text: "Competitors like Snapple, Lipton, and Pure Leaf lean on realistic photography and health claims. Arizona stands apart through bold illustration and pattern, so I doubled down on that instead of competing on realism. A mind map of the brand pulled out its strongest associations: cherry blossoms, the 99-cent price, gas stations, and skate culture.",
        images: ["public/projects/arizona-mindmap.jpg"] },                                  // p.15
      { heading: "Process", text: ["I explored three concepts: ingredients, negative-space cans, and a \"cult following\" idea built around where people actually drink Arizona. The third won because it was the most ownable and worked as collectible prints.", "Tight sketches of roller blading, a gas station, and a skate park came next. In revisions I built out the skate park background, added a ramp for motion, and matched the lettering across all three so they read as one series."],
        images: ["public/projects/arizona-concepts.jpg", "public/projects/arizona-sketches.jpg"] },   // p.19, p.22
      { heading: "Final", text: "Bold color, sharp-angled flames, and the can front and center. I mocked the posters up as a wall print and an \"Arizona Land\" display to show how the series could live in a real space.",
        images: ["public/projects/arizona-mockup-1.jpg", "public/projects/arizona-mockup-2.jpg"] }, // p.24
    ],
    deck: "images/projects/arizona process book.pdf",
  },

];
 /* {
    title: "Campus to Crag",
    cover: "projects/crag-hero.jpg",             // PDF p.3: the sell sheet
    meta: "Pattern design · Product line · Student concept project",
    description: "A Back to School collection of three climbing-inspired patterns for Fjällräven backpacks, made for college students.",
    sections: [
      { heading: "Overview", text: "Fjällräven's mission is to get more people outdoors. I used climbing as the bridge to campus life: ropes, carabiners, and rock faces became a three-pattern system (simple, toss, and hero) that sits on a Kånken-style backpack without losing the brand's look." },
      { heading: "Research", text: "I studied Fjällräven's history, mission, and colors, then looked at how Vans, Rifle Paper Co., and Vera Bradley build identity through pattern. I wrote a persona, Avery, a 20-year-old student who wants a bag that lasts but doesn't look like everyone else's. Her frustrations with boring and cheap bags shaped the brief." },
      { heading: "Process", text: ["I drew eight patterns across four themes (knots and rope, climbing holds, outdoor gear, and other equipment), each as a hero, toss, and simple version. Two sets were digitized and mocked up on backpacks.", "In critique, feedback pointed me toward bigger scale, stronger color, and different strap colors, and the carabiner pattern was picked as the hero."],
        images: ["projects/crag-explorations.jpg", "projects/crag-mockups.jpg"] },       // p.13, p.14-15
      { heading: "Final", text: "The finished collection is Climbing? (simple), The Crux (toss), and On Belay? (hero), shown together with the bags and climbing gear.",
        images: ["projects/crag-patterns.jpg"] },                                     // p.3, the three patterns
    ],
    deck: "decks/fjallraven-process-book.pdf",
  },
  {
    title: "Wyrd Typeface",
    cover: "projects/wyrd-hero.jpg",           // PDF p.2: the specimen poster
    meta: "Type design · FontStruct",
    description: "A display serif that twists Gothic letterforms into something strange and pixel-built, made for posters, album covers, and experimental branding.",
    sections: [
      { heading: "Overview", text: "Wyrd is a modular display typeface inspired by Gothic elegance and cybersigilism, built on a pixel grid in FontStruct. Sharp serifs meet wobbling strokes in the stems, shoulders, and terminals. It's for designers who are tired of generic fonts and want type that acts like artwork." },
      { heading: "Research", text: "I wrote two personas: Jade, a graphic designer in LA, and Alex, a musician in Brooklyn. Both struggle to find type that feels experimental without feeling overused or too traditional. I then studied swashy display faces, modular alphabets, and distorted lettering to see how far letterforms can stretch and still read.",
        images: ["projects/wyrd-personas.jpg", "projects/wyrd-research.jpg"] },       // p.3, p.6
      { heading: "Process", text: "I started with thumbnails of the same letters in several directions, then built three FontStruct trials: a rounded geometric style, a blackletter-leaning style, and a serif with squiggly details. The third won because the wobble gave the letters personality. From there I refined shapes pixel by pixel and expanded a first set of 12 capitals, 12 lowercase, numerals, and punctuation into the full character set.",
        images: ["projects/wyrd-thumbs.jpg", "projects/wyrd-trials.jpg", "projects/wyrd-fontstruct.jpg"] },  // p.11, p.12, p.13
      { heading: "Final", text: "The specimen poster annotates the details: thick-stem capitals, a double-story a, square tittle, squiggly spine and terminals, and a tall x-height.",
        images: ["projects/wyrd-final-set.jpg"] },                                    // p.15
    ],
    deck: "decks/wyrd-process-book.pdf",
  },
  {
    title: "Avatar Series",
    cover: "projects/avatar-hero.jpg",         // PDF p.3: the two final avatars
    meta: "Character illustration · Digital",
    description: "A self-portrait avatar and two companion avatars of my roommates, drawn as one cohesive set.",
    sections: [
      { heading: "Overview", text: "Avatars are tiny pieces of identity, so every choice has to count. I drew myself in a soft-edgy style with oversized glasses, big eyes, and a limited palette of black, brown, beige, pink, and gray, then applied the same rules to two friends so the set feels like one world." },
      { heading: "Research", text: "Across avatar and character references I noticed the same patterns: simplified faces, exaggerated features like eyes, hair, and accessories, and centered compositions that stay readable at profile size. Mind maps for me and each roommate helped decide which traits to draw.",
        images: ["projects/avatar-mindmap.jpg"] },                                    // p.12
      { heading: "Process", text: "I sketched three directions: a loose doodle style, a black-and-white minimalist style, and a colored chibi. The doodle style felt most like me (confident, playful, a little edgy), so I built a moodboard around it and refined it into color with two expressions. Then I used the same line weight, proportions, and palette logic for Joey and Maya, changing hair, makeup, and expression to fit each of them.",
        images: ["projects/avatar-directions.jpg", "projects/avatar-chosen.jpg"] },    // p.14, p.19
      { heading: "Final", text: "The finished set holds up as a small profile picture, which I tested in a social profile mockup.",
        images: ["projects/avatar-roomies.jpg", "projects/avatar-mockup.jpg"] },      // p.23 (avatars only), p.20
    ],
    deck: "decks/avatar-process-book.pdf",
  },
];
*/