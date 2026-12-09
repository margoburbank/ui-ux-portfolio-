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
      { heading: "Overview", text: "Create a Back-to-School backpack collection for Fjällräven targeting college students, using color and pattern to connect the brand's outdoor identity with everyday campus life." },
      { heading: "Final Design", text: "Develop three final patterns (toss, storytelling, and simple) that combine playful colors and climbing elements while maintaining Fjällräven's recognizable aesthetic.",
        images: ["projects/pattern final design.jpg"] }, 
      { heading: "Research", text: "Research Fjällräven's brand identity, target audience, and sustainability values, along with other companies that use distinctive colors and patterns to strengthen their branding.",
        images: ["projects/pattern research 1.jpg"] },                      
      { heading: "Process", text: ["Explore eight unique pattern concepts, experiment with different color palettes and repeating motifs, and refine the strongest three patterns based on critique feedback before applying them to a standard backpack mockup."],
        images: ["projects/pattern process 1.jpg", "projects/pattern process.jpg"] }, 
       ],
    deck: "/pattern process deck.pdf",
  },

  {
    title: "Avatar Design",
    cover: "projects/avatar final.jpg",         
    sections: [
      { heading: "Overview", text: "Create an illustrated avatar representing myself that captures my personality, interests, and personal style through a unique visual identity. Additionally created two other avatars in the same visual style" },
      { heading: "Final Design", text: "Develop three illustrated avatars, myself and my roomates, using a cohesive illustration style with consistent colors, shapes, and details while allowing each person's individuality to show.",
        images: ["projects/avatar friends.jpg"] }, 
      { heading: "Research", text: "Explore different illustration styles, avatar designs, color palettes, and character illustrations to find a visual direction that feels personal, recognizable, and cohesive.",
        images: ["projects/avatar research 1.jpg", "projects/avatar research.jpg"] },                      
      { heading: "Process", text: ["Experiment with 3 different styles of facial features, hairstyles, clothing, and color combinations before refining the illustrations into three matching avatars."],
        images: ["projects/avatar process.jpg",] }, 
       ],
    deck: "/avatar process deck.pdf",
  },
  
  ];