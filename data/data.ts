import stReportImg from "@/public/project-st-report.png";
import codelingoImg from "@/public/project-codelingo.png";
import lastfmImg from "@/public/project-lastfm-match.png";
import { StaticImageData } from "next/image";

export const site = {
  name: "Camryn Pearson",
  title: "Camryn Pearson — Designer & Developer",
  description:
    "Brooklyn-based designer and developer building beautiful and accessible websites and apps with React, Next.js, Javascript, CSS/SCSS, and PostgreSQL.",
};

export const personalLinks = {
  github: "https://github.com/camrynobscura",
  linkedin: "https://www.linkedin.com/in/camrynpearson/",
  email: "mailto:camrynpearson@gmail.com",
  resume: "/Camryn_Pearson_Portfolio.pdf",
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
      "Javascript",
      "CSS/SCSS",
      "Drupal",
      "Figma",
      "React",
    ],
    content: [
      "As the web team's only dedicated frontend developer, I built and maintained responsive, standardized UI across Smile Train's domestic and international sites.",
      "Helped scope a full site rebuild (10+ sites, hundreds of pages), then worked with an outside agency on a major platform migration — contributing design input, content transfer, and post-launch fixes.",
      "Designed and built Smile Train's [2022 online annual report](https://annualreport.smiletrain.org/2022), working closely with stakeholders to balance technical and UI/UX needs.",
      "Also built an app for standardized email signatures, rolled out to 150+ staff.",
    ],
  },
  {
    name: "Grace Hopper Academy",
    time: "2018-2019",
    link: "https://www.gracehopper.com/",
    position: "Student",
    technologies: [
      "Javascript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Express",
    ],
    content: [
      "I spent 4 months in the Grace Hopper program at Fullstack Academy in NYC, studying fullstack software development. The program focused on Javascript, Node.js, React, Redux, Express, PostgreSQL, Sequelize, Mocha & Chai, and CSS.",
      "Built Codelingo with a 4-person team — a quiz app that teaches JavaScript — and also helped build a fullstack e-commerce site.",
    ],
  },
  {
    name: "Human Rights Watch",
    time: "2016",
    link: "https://www.hrw.org/",
    position: "Health & Human Rights Division Intern",
    content: [
      "Contributed writing, editing, and research to reports on [the mining industry in Malawi](https://www.hrw.org/report/2016/09/27/they-destroyed-everything/mining-and-human-rights-malawi) and [the property rights of widows in Zimbabwe](https://www.hrw.org/report/2017/01/24/you-will-get-nothing/violations-property-and-inheritance-rights-widows-zimbabwe).",
      "I researched climate change and human rights issues in the Arctic for potential HRW report.",
      "I also helped draft advocacy letters to governments and UN agencies.",
    ],
  },
  {
    name: "University of Toronto",
    time: "2015-2017",
    link: "https://munkschool.utoronto.ca/",
    position: "MGA Student",
    technologies: ["R", "RStudio"],
    content: [
      "As a graduate consultant, I worked with the City of Toronto and my graduate capstone group to write a 40-page report exploring alternative financing for low-carbon resilience initiatives.",
      "I also contributed research on the Montreal Protocol to a G7 compliance report.",
      "Included a course on applying qualitative and quantitative methods to conduct research for policy purposes, using R and RStudio.",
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
      "I double-majored in History and International Relations at UC Davis, and studied abroad in Melbourne and Geneva — including a summer studying global inequality in Geneva.",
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
}

export const projects: Project[] = [
  {
    name: "Last.fm Match",
    description: [
      "A web app that scores how compatible two Last.fm users' music taste is and ranks the artists and tracks they share.",
      "Built solo with React, Vite, and SCSS. Every API call is proxied through a Netlify function so the Last.fm key never reaches the browser. WCAG 2.2 AA audited with a 100 Lighthouse score.",
    ],
    demo: "https://lastfm-match.netlify.app/",
    technologies: ["React", "Vite", "SCSS", "Netlify Functions"],
    img: lastfmImg,
    alt: "Last.fm Match's input screen, with fields for two Last.fm usernames, a date range selector, and a Match button to compare their listening history",
    visibility: "home"
  },{
    name: "Smile Train Annual Report",
    description: [
      "I designed Smile Train's 2022 online annual report in Figma, and built it out using React, Tailwind, and CSS animations.",
      "I worked with stakeholders across the org to balance technical and UI/UX needs.",
    ],
    demo: "https://annualreport.smiletrain.org/2022",
    technologies: ["React", "Tailwind", "Figma"],
    img: stReportImg,
    alt: "Topline stats from the annual report — 1.5M+ surgeries supported, 90+ countries served, and other key impact numbers",
    visibility: "home"
  },
  {
    name: "Codelingo",
    description: [
      "A Duolingo-like progressive web app that quizzes you on your Javascript knowledge, and lets you compete with friends and rack up points to climb live leaderboard.",
      "Built with a 4-person team — I led the visual design and front-end build using React and Redux, while the backend ran on Firebase's Realtime Database.",
    ],
    source: "https://github.com/code-lingo/code-lingo",
    technologies: ["Firebase", "React", "Redux", "Heroku"],
    img: codelingoImg,
    alt: "Codelingo's dashboard showing four quiz levels, a coder stats panel, and a leaderboard ranking players by points",
    visibility: "home"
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
    visibility: "hidden"
  },
];
