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
  email: "margoburbank1@gmail.com",
  tools: ["Ae", "Ps", "Ai"],
};

/* To add a project: copy one block, paste it at the TOP of the list, edit it. */
export const projects: Project[] = [
  {
    title: "Arizona Tea Ad Series",
    cover: "projects/arizona hero.JPG",          // PDF p.3: the three final ads together
    sections: [
      { heading: "Overview", text: "A series of three illustrated posters celebrating Arizona’s brand identity, its loyal fans, and the everyday places where people enjoy its drinks." },
      { heading: "Final Design", text: "The posters use bold colors, playful details, and recognizable imagery. The hand-drawn style reflects Arizona’s nostalgic identity, connecting its iconic packaging with the culture and places surrounding the brand.",
        images: ["projects/arizona digital 1.JPEG", "projects/arizona digital 2.JPEG", "projects/arizona digital 3.JPEG"] }, // p.24
      { heading: "Research", text: "Competitors like Snapple, Lipton, and Pure Leaf lean on realistic photography and health claims. Arizona stands apart through bold illustration and patterny blossoms.",
        images: ["projects/arizona research.jpg", "projects/arizona client research.jpg"] },                      
      { heading: "Process", text: ["Explored three concepts: ingredients, negative-space cans, and a \"cult following\" idea built around where people actually drink Arizona."],
        images: ["projects/arizona concept 1.jpg", "projects/arizona concept 2.jpg", "projects/arizona concept 3.jpg"] },   // p.19, p.22
       ],
    deck: "/arizona process deck.pdf",
  },

  {
    title: "Margo Resume",
    cover: "projects/resume.jpg",
    sections: [
      { heading: "Resume", images: ["projects/resume.jpg"] },
    ],
  },

  {
    title: "Fjallraven Pattern Design",
    cover: "projects/pattern final.png",         
    sections: [
      { heading: "Overview", text: "" },
      { heading: "Final Design", text: "The final patterns are a playful take on climbing elements. This accurately aligns with Fjallraven's adventurous spirit.",
        images: ["projects/pattern final design.jpg"] }, // p.24
      { heading: "Research", text: "",
        images: ["projects/pattern research 1.jpg"] },                      
      { heading: "Process", text: [""],
        images: ["projects/pattern process 1.jpg", "projects/pattern process.jpg"] }, 
       ],
    deck: "/pattern process deck.pdf",
  },

    {
    title: "Avatar Design",
    cover: "projects/avatar final.jpg",         
    sections: [
      { heading: "Overview", text: "" },
      { heading: "Final Design", text: "The final patterns are a playful take on climbing elements. This accurately aligns with Fjallraven's adventurous spirit.",
        images: ["projects/avatar friends.jpg"] }, 
      { heading: "Research", text: "",
        images: ["projects/avatar research 1.jpg", "projects/avatar research.jpg"] },                      
      { heading: "Process", text: [""],
        images: ["projects/avatar process.jpg",] }, 
       ],
    deck: "/avatar process deck.pdf",
  },
  
  ];/*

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