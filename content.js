/* =========================================================
   SITE CONTENT: edit projects and themes here.
   The grid, the index list and the side panel are all built from this file.
   Anything marked todo: true is highlighted yellow on the page until you fill it in.
   ========================================================= */

const CDN = "https://images.squarespace-cdn.com/content/v1/662161562e67f2666f275b64/";
// TODO(Sarah): once images are copied into images/, change each img to "images/<file>.png"

window.THEMES = {
  yahoo: {
    label: "Yahoo",
    title: "A headline about the impact of your Yahoo work",
    intro: "Two or three sentences: your role, the product area, the problem you were brought in to solve, and what has changed because of your work.",
    todo: true,
  },
  vision: {
    label: "Vision",
    title: "I love to develop product visions",
    intro: "Nothing excites me more than crafting a vision to solve an ambitious problem. I lean on storytelling and creative visualization to convince stakeholders, and I run workshops so teams feel ownership while executing on a shared vision.",
  },
  zero: {
    label: "Zero to one",
    title: "I build zero-to-one products, and start teams from the ground up",
    intro: "I’ve built a reputation for taking on ambiguous, company-changing problems. As founding designer on numerous teams, I took features from foundation to MVP, built the roadmap, mentored, then handed the work to a growing designer so I could take on the next big problem.",
  },
  lead: {
    label: "Leadership",
    title: "I lead horizontally, leveling up our work and practice",
    intro: "I’ve directed design, content strategy and UX quality across our most important cross-company initiatives. At Hinge Health I also leveled up much of our design process: I started our first UX research practice and was a key player in growing the team from 4 to 32 designers.",
  },
};

window.PROJECTS = [
  // ---- Yahoo (TODO: replace) ----
  { id: "y1", theme: "yahoo", todo: true, title: "Yahoo project one", company: "Yahoo", year: "2025", img: "", alt: "" },
  { id: "y2", theme: "yahoo", todo: true, title: "Yahoo project two", company: "Yahoo", year: "2025", img: "", alt: "" },
  { id: "y3", theme: "yahoo", todo: true, title: "Yahoo project three", company: "Yahoo", year: "2026", img: "", alt: "" },

  // ---- Vision ----
  { id: "v1", theme: "vision", title: "A 3-year vision of the Hinge Health core experience, extending to wearable devices", company: "Hinge Health", year: "2023",
    img: CDN + "0190f39e-2276-4031-951e-1ca7fdc93cc8/P1-1+%283%29.png", alt: "Laptop showing a person exercising at home with a wearable device" },
  { id: "v2", theme: "vision", title: "A vision for AI-powered personalization", company: "Hinge Health", year: "2024",
    img: CDN + "4f776d8b-84f0-43a6-b0dc-5d908679763a/P1-2+%281%29.png", alt: "Phone screens showing a personalized home feed" },
  { id: "v3", theme: "vision", title: "An 18-month vision for computer-vision guided exercise with AR", company: "Hinge Health", year: "2023",
    img: CDN + "c63181d5-509d-4754-b71d-0b6eb396cb74/P1-3+%283%29.png", alt: "Laptop showing a person doing an exercise guided by augmented reality" },

  // ---- Zero to one ----
  { id: "z1", theme: "zero", title: "Computer-vision guided exercise MVP", company: "Hinge Health", year: "2021", featured: true,
    img: CDN + "0675fca8-5cde-469a-b89c-38c6328a596c/P2-2.png", alt: "Phone screens showing a person being tracked while doing a squat" },
  { id: "z2", theme: "zero", title: "Lyft’s in-app chat support MVP", company: "Lyft", year: "2018",
    img: CDN + "e3b4db0a-617f-4fb1-a1a3-c2112df9f5f9/P2-1.png", alt: "Phone screen of an in-app support chat" },
  { id: "z3", theme: "zero", title: "Clinician and patient video visits MVP", company: "Hinge Health", year: "2020",
    img: CDN + "cf8ef7fd-6ea8-44d9-8d58-06fb3c9a9839/P2-3.png", alt: "Phone screen of a video visit with a clinician" },
  { id: "z4", theme: "zero", title: "Tickets for restaurant special events MVP", company: "OpenTable", year: "2017",
    img: CDN + "1506139f-2a24-45bc-9545-a7edde549c07/P2-4.png", alt: "Tablet and phone screens for booking restaurant event tickets" },

  // ---- Leadership ----
  { id: "l1", theme: "lead", title: "Company-wide guidelines for AI and personalization", company: "Hinge Health", year: "2024",
    img: CDN + "810f5379-cbfa-4fce-8ac3-7cbae3824009/P3-1.png", alt: "Pages from company-wide guidelines for AI and personalization" },
  { id: "l2", theme: "lead", title: "Visual and content alignment for exercise personalization, across the organization", company: "Hinge Health", year: "2023",
    img: CDN + "c0271b31-66ba-47ab-b8a6-fa24d892e4f4/P3-2.png", alt: "Screens showing aligned visual and content treatments for exercise personalization" },
  { id: "l3", theme: "lead", title: "The first UX research practice at Hinge Health", company: "Hinge Health", year: "2020",
    img: CDN + "8fafdf57-4af8-4474-b55c-16fb0cb1350d/P3-3.png", alt: "Artifacts from the first UX research practice at Hinge Health" },
];
