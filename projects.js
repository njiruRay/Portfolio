// Add or edit work here. The page builds itself from these lists.
// img is a file name in img/, and page: true shows the whole piece on a tinted tile.
// The first eight pieces are shown before someone chooses "Show all work".
// Confidential client work has "need" and "built" text. Never add the client's name,
// a link, real screens or real figures; use a drawing with invented data for img.
const CATEGORIES = [
  "PHP development", "Frontend", "WordPress", "UI/UX",
  "Graphic design", "Motion graphics", "Audio and video", "Social media"
];

const WORK = [
  { name: "360eco online shop", img: "eco.jpg", cats: ["Frontend"], text: "Vue storefront with cart, accounts and WhatsApp order confirmation.", role: "Lead developer", link: "https://360eco.vercel.app" },
  { name: "Puppet and character animation", img: "animation.jpg", cats: ["Motion graphics"], text: "2D characters built and animated in Adobe Animate.", role: "Animator", link: "https://youtu.be/0odL4xg4boc" },
  { name: "Construction management system", img: "construction.svg", cats: ["Frontend", "UI/UX"], text: "Angular screens for running building sites and their teams.", role: "Frontend developer in a team",
    need: "A construction business needed schedules, attendance, wages and payments in one system.", built: "I worked on the frontend: the screens for these tasks, built on a shared component library so they look and behave alike.", tools: "Angular, Angular Material, Tailwind CSS" },
  { name: "Rooftop Hub", img: "rooftop-site.jpg", cats: ["Frontend"], text: "Vue website for a co-working space, podcast studio and rooftop venue.", role: "Developer", link: "https://rooftophub.org" },
  { name: "Dairy platform prototype", img: "dairy.jpg", cats: ["UI/UX"], text: "Clickable prototype with a design system and dashboards for seven user roles.", role: "Designer", link: "https://github.com/njiruRay/Dairy-Site" },
  { name: "The Rooftop flyer", img: "rooftop-flyer.jpg", page: true, cats: ["Graphic design"], text: "Two-sided flyer showing the spaces available.", role: "Designer" },
  { name: "Organisational assessment platform", img: "assessment.svg", cats: ["PHP development", "UI/UX"], text: "Laravel platform that scores, approves and follows up assessments.", role: "Sole developer",
    need: "An organisation working in many countries needed one way to assess its members and follow their progress.", built: "I designed and built the full platform: uploads and approvals, scoring, follow-up rounds, dashboards for each role, and PDF and Excel reports.", tools: "Laravel, PostgreSQL, Tailwind CSS, Alpine.js" },
  { name: "Coworking Space post", img: "coworking.jpg", page: true, cats: ["Social media", "Graphic design"], text: "Promotion for The Rooftop's shared desks.", role: "Designer" },
  { name: "Meeting and election voting system", img: "voting.svg", cats: ["PHP development"], text: "Laravel system for formal votes, with proxies and observers.", role: "Sole developer",
    need: "A member organisation needed to run formal votes and elections that people could trust.", built: "I designed and built the full system: agendas, ballots, proxy voting, observer access and a log that shows if a record has been changed.", tools: "Laravel, PHP, Blade" },
  { name: "Scholarship application portal", img: "selection.svg", cats: ["WordPress", "PHP development"], text: "Custom WordPress plugin for applications and selection.", role: "Sole developer",
    need: "A scholarship programme needed to take applications online and choose candidates in two stages.", built: "I wrote a custom plugin for the application form and the two selection stages, inside the existing website.", tools: "WordPress, PHP" },
  { name: "Impact report", img: "impact.jpg", page: true, cats: ["Graphic design"], text: "Sixteen-page report in English and French.", role: "Contributor in a team" },
  { name: "Annual report", img: "annual.jpg", page: true, cats: ["Graphic design"], text: "Landscape report on the year's programmes.", role: "Contributor in a team" },
  { name: "Youth podcast", img: "episode.jpg", cats: ["Audio and video"], text: "Recording, editing and publishing of youth-focused episodes.", role: "Producer and editor" },
  { name: "Volunteer Day post", img: "volunteer.jpg", page: true, cats: ["Social media", "Graphic design"], text: "Awareness day post for social channels.", role: "Designer" },
  { name: "The Rooftop logo", img: "rooftop-logo.jpg", page: true, cats: ["Graphic design"], text: "Identity for a co-working space.", role: "Designer" },
  { name: "Merchandise design", img: "hoodie.jpg", page: true, cats: ["Graphic design"], text: "Branded merchandise, shown in a photo album.", role: "Designer", link: "https://flic.kr/s/aHBqjBd2GT" },
  { name: "SAWA campaign", img: "sawa.jpg", page: true, cats: ["Social media", "Graphic design"], text: "Carousels and posts sized for each social channel.", role: "Designer" },
  { name: "PowerSpace podcast promotion", img: "podcast.jpg", page: true, cats: ["Social media", "Graphic design"], text: "Social artwork inviting listeners to the podcast.", role: "Designer" },
  { name: "Nonprofit website management", cats: ["WordPress"], text: "Content, page design, performance and security for an international organisation's website.", role: "Site manager, with the Communications Manager" },
  { name: "Content management system", cats: ["PHP development"], text: "Laravel system for blog posts, pages, menus and media.", role: "Developer" },
  { name: "Rooftop website and admin", cats: ["PHP development"], text: "First version of the co-working space website, in plain PHP with its own admin area.", role: "Developer", link: "https://github.com/njiruRay/rooftop" },
  { name: "Brand guideline", cats: ["Graphic design"], text: "45-page guide to an organisation's visual identity.", role: "Contributor in a team" },
  { name: "Training reel", cats: ["Motion graphics", "Social media"], text: "Short animated reel for a youth training.", role: "Designer" },
  { name: "Climate Games documentary", cats: ["Audio and video"], text: "Edit structure, story map and on-screen graphics plan.", role: "Editor" },
  { name: "Social media reach report", cats: ["Social media"], text: "Six-month analysis of reach from Meta post data.", role: "Analyst" }
];
