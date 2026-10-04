import stReportImg from "@/public/project-st-report.png";
import codelingoImg from "@/public/project-codelingo.png";
import lastfmImg from "@/public/project-lastfm-match.png";
import shadewalkerImg from "@/public/project-shadewalker.png";
import wnbaArcImg from "@/public/project-wnba-arc.png";
import { StaticImageData } from "next/image";

export const site = {
  name: "Camryn Pearson",
  title: "Camryn Pearson — Software Engineer",
  description:
    "Brooklyn-based software engineer building beautiful and accessible websites and apps with React, Next.js, JavaScript, CSS/SCSS, and PostgreSQL.",
};

export const personalLinks = {
  github: "https://github.com/camrynobscura",
  linkedin: "https://www.linkedin.com/in/camrynpearson/",
  email: "mailto:camrynpearson@gmail.com",
  resume: "/Camryn_Pearson_Resume.pdf",
};

export interface Experience {
  name: string;
  time: string;
  link: string;
  position: string;
  technologies?: string[];
  content: string[];
}

export const experience: Experience[] = [
  {
    name: "Smile Train",
    time: "2019-2023",
    link: "https://www.smiletrain.org",
    position: "Frontend Developer",
    technologies: [
      "JavaScript",
      "CSS/SCSS",
      "Drupal",
      "Figma",
      "React",
    ],
    content: [
      "I was the sole frontend developer at Smile Train, a global non-profit that provides free cleft lip and palate surgery to children. I built and maintained the UI across their domestic and international sites, and helped scope a full site rebuild, working with an outside agency on the platform migration.",
      "I designed and built Smile Train's [2022 online annual report](https://annualreport.smiletrain.org/2022) and made an internal React app for our staff to help generate and standardize email signatures."
    ],
  },
  {
    name: "Grace Hopper Academy",
    time: "2018-2019",
    link: "https://www.gracehopper.com/",
    position: "Student",
    technologies: [
      "JavaScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Express",
    ],
    content: [
      "I spent 4 months in the Grace Hopper program at Fullstack Academy in NYC, studying fullstack software development. The program focused on JavaScript, Node.js, React, Redux, Express, PostgreSQL, Sequelize, Mocha & Chai, and CSS.",
    ],
  },
  {
    name: "Human Rights Watch",
    time: "2016",
    link: "https://www.hrw.org/",
    position: "Health & Human Rights Division Intern",
    content: [
      "Contributed writing, editing, and research to reports on [the mining industry in Malawi](https://www.hrw.org/report/2016/09/27/they-destroyed-everything/mining-and-human-rights-malawi) and [the property rights of widows in Zimbabwe](https://www.hrw.org/report/2017/01/24/you-will-get-nothing/violations-property-and-inheritance-rights-widows-zimbabwe).",
      "I researched climate change and human rights issues in the Arctic for potential HRW report and also helped draft advocacy letters to governments and UN agencies.",
    ],
  },
  {
    name: "University of Toronto",
    time: "2015-2017",
    link: "https://munkschool.utoronto.ca/",
    position: "MGA Student",
    technologies: ["R", "RStudio"],
    content: [
      "I received a Master of Global Affairs from The Munk School at the University of Toronto. For my capstone I worked in a graduate team with the City of Toronto to research alternative financing for low-carbon resilience initiatives.",
      "I also contributed some research on the Montreal Protocol to a G7 compliance report, and took a course on applying qualitative and quantitative methods to conduct research for policy purposes using R and RStudio.",
    ],
  },
  {
    name: "ICRI",
    time: "2013-2015",
    link: "https://www.icrichild.org/",
    position: "Program Associate",
    technologies: ["Squarespace", "Photoshop", "Illustrator"],
    content: [
      "Built a new website and led a digital strategy overhaul — traffic doubled, and Facebook and Twitter followings grew 5x and 8x.",
      "Designed brochures, fact sheets, advocacy materials, and other graphic content with Adobe Photoshop and Illustrator.",
    ],
  },
  {
    name: "UC Davis",
    time: "2007-2011",
    link: "https://www.ucdavis.edu/",
    position: "Student",
    content: [
      "I double-majored in History and International Relations at UC Davis. I also studied abroad at the University of Melbourne and did a summer abroad program studying global inequality in Geneva.",
    ],
  },
];

export interface Project {
  name: string;
  description: string[];
  demo?: string;
  article?: string;
  source?: string;
  technologies: string[];
  img?: StaticImageData;
  alt?: string;
  visibility: "home" | "all" | "hidden";
  time: string;
}

export const projects: Project[] = [
  {
    name: "Shade Walker",
    description: [
      "An NYC walking router that finds the shadiest path to get to your destination. You select shade priority to increase shade on your route by taking small detours.", "It scores every block's shadiness using NYC Open Data's tree records and building heights, with each building's shadow computed from the sun's angle, then routes over OpenStreetMap's sidewalk network.",
    ],
    demo: "https://shadewalker.nyc/",
    technologies: ["Python", "TypeScript", "React", "FastAPI"],
    source: "https://github.com/camrynobscura/shadewalker",
    img: shadewalkerImg,
    alt: "Shade Walker's route screen, with a NYC map plotting the shadiest walking route in green against the fastest route in pink, and a side panel showing start and end addresses, and shade-priority options (max, med, low, none) that each list the route's time, distance, and percent shaded",
    visibility: "home",
    time: "2026"
  },{
    name: "Arc: Women's Basketball Analytics",
    description: [
      "A WNBA analytics app that makes it easy to see when a player peaked, when they slumped, and how they compare to the rest of the league. Each season is colored on a heatmap against their career average, the league that year, or players at their position.", "It stores ESPN stats for all past and present WNBA players and updates the data daily during the regular season.",
    ],
    demo: "https://wbb-arc.netlify.app",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    source: "https://github.com/camrynobscura/wbb-arc",
    img: wnbaArcImg,
    alt: "WNBA Arc's player page for A'ja Wilson, with a season-by-season heatmap of her stats, where each cell is colored red above and blue below her own career average",
    visibility: "home",
    time: "2026"
  },
  {
    name: "Last.fm Match",
    description: [
      "A web app that scores two Last.fm users' musical compatibility and ranks the artists and tracks they share, using the Last.fm API.",
    ],
    demo: "https://lastfm-match.netlify.app/",
    technologies: ["React", "Vite", "SCSS"],
    source: "https://github.com/camrynobscura/lastfm-match",
    img: lastfmImg,
    alt: "Last.fm Match's input screen, with fields for two Last.fm usernames, a date range selector, and a Match button to compare their listening history",
    visibility: "home",
    time: "2026"
  },{
    name: "Smile Train Annual Report",
    description: [
      "I designed Smile Train's 2022 online annual report in Figma, and built it out using React, Tailwind, and CSS animations.",
    ],
    demo: "https://annualreport.smiletrain.org/2022",
    technologies: ["React", "Tailwind", "Figma"],
    img: stReportImg,
    alt: "Topline stats from the annual report — 1.5M+ surgeries supported, 90+ countries served, and other key impact numbers",
    visibility: "hidden",
    time: "2023"
  },
  {
    name: "Codelingo",
    description: [
      "A Duolingo-like web app that quizzes you on your JavaScript knowledge, and lets you compete with friends and earn points to climb a live leaderboard.",
      "Built with a 4-person team — I led the visual design and front-end build.",
    ],
    source: "https://github.com/code-lingo/code-lingo",
    technologies: ["Firebase", "React", "Redux", "Heroku"],
    img: codelingoImg,
    alt: "Codelingo's dashboard showing four quiz levels, a coder stats panel, and a leaderboard ranking players by points",
    visibility: "hidden",
    time: "2019"
  },

  {
    name: "Planet Plant",
    description: [
      "A fully deployed e-commerce website where users can buy plants and pay through Stripe, built in a 4-person team.",
      "I designed and styled the frontend with CSS and implemented the component flow using React. We configured authentication with OAuth and a payment system with Stripe's API.",
    ],
    source: "https://github.com/OxNeptune/graceShopper",
    technologies: [
      "React",
      "PostgreSQL",
      "Express",
      "OAuth",
      "Stripe API",
    ],
    visibility: "hidden",
    time: "2019"
  },
];
