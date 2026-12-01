/* =====================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Images live in:  public/images/        (background)
                    public/images/projects/ (project images)
   In this file, just write the file name, e.g. "wtf-cover.jpg".
   ===================================================== */

export interface Project {
  title: string;            // shown under the icon and in the window title
  cover?: string;           // the small icon image, e.g. "projects/one-cover.jpg"
  images?: string[];        // images shown when opened (falls back to cover)
  description?: string;     // optional text in the opened window
  link?: string;            // optional "Visit project" button
}

export interface Site {
  title: string;            // browser tab title
  background: string;       // file inside public/images/
  instagram: string;
  email: string;
  tools: string[];          // decorative dock icons (use [] for none)
}

export const site: Site = {
  title: "Margo Burbank Portfolio",
  background: "background.JPG",
  instagram: "https://instagram.com/margo_burbank",
  email: "Margoburbank1@gmail.com",
  tools: ["Ae", "Ps", "Ai"],
};

/* To add a project: copy one block, paste it at the TOP of the list, edit it. */
export const projects: Project[] = [
  { title: "Project One",    cover: "projects/one.jpg",   images: ["projects/one.jpg", "projects/one-2.jpg"], description: "What this project is." },
  { title: "Project Two",    cover: "projects/two.jpg",   link: "https://example.com" },
  { title: "Project Three" },   // no image yet = gradient placeholder
  { title: "Project Four" },
  { title: "Project Five" },
  { title: "Project Six" },
  { title: "Project Seven" },
  { title: "Project Eight" },
];
