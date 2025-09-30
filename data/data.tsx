export const blogPosts = [];

export const personalLinks = {
  github: "https://github.com/camrynobscura",
  linkedin: "https://www.linkedin.com/in/camrynpearson/",
  email: "mailto:camrynpearson@gmail.com",
  resume: "/Camryn_Pearson_Resume.pdf",
};

interface myExperience {
  name: string;
  value: string;
  time: string;
  link: string;
  position: string;
  technologies?: string[];
  content: string[];
}

export const experience: myExperience[] = [
  {
    name: "Smile Train",
    value: "Smile Train",
    time: "2019-2023",
    link: "https://www.smiletrain.org",
    position: "Frontend Developer",
    technologies: [
      "Javascript",
      "CSS/SCSS",
      "HTML",
      "React",
      "Figma",
      "Tailwind",
      "Typescript",
      "Drupal",
    ],
    content: [
      "As the web team's only dedicated frontend developer I designed, coded, and maintained website content on Smile Train's domestic and international sites on Drupal, using HTML, CSS/SCSS, and Javascript, ensuring responsive design and standardized UI.",
      "I also designed Smile Train's 2023 online annual report using Figma, and built it out using React and Tailwind, while working with with internal stakeholders to gather requirements based on technical and UI/UX needs.",
      "I built and designed an React app that generated standardized email signatures for the organization, which was deployed to all staff.",
    ],
  },
  {
    name: "Grace Hopper Academy",
    value: "Grace Hopper Academy",
    time: "2018-2019",
    link: "https://www.gracehopper.com/",
    position: "Student",
    technologies: [
      "Javascript",
      "React",
      "Redux",
      "Node.js",
      "PostgreSQL",
      "Express",
      "Sequelize",
      "Mocha & Chai",
      "CSS",
    ],
    content: [
      "From 2018 to 2019 I attended the 4-month Grace Hopper fullstack software development bootcamp at Fullstack Academy in NYC. The program focused on Javascript, Node.js, React, Express, and PostgreSQL.",
      "During the program I built the app Codelingo with a 4-person team--a fullstack app that used quiz games to teach users Javascript. I also worked with a team to build a fullstack e-commerce website with full payment integration using Stripe.",
    ],
  },
  {
    name: "Human Rights Watch",
    value: "Human Rights Watch",
    time: "2016",
    link: "https://www.hrw.org/",
    position: "Health & Human Rights Division Intern",
    content: [
      "Contributed writing, editing, and research to reports on the mining industry in Malawi and the property rights of widows in Zimbabwe.",
      "Researched climate change and human rights issues in the Arctic for potential HRW report and produced brief summarizing key issues and findings.",
      "Assisted in drafting advocacy letters to governments and UN agencies.",
    ],
  },
  {
    name: "University of Toronto",
    value: "University of Toronto",
    time: "2015-2017",
    link: "https://munkschool.utoronto.ca/",
    position: "MGA Student",
    technologies: ["R", "RStudio"],
    content: [
      "Worked with the City of Toronto as a Graduate Consultant to research and develop a 40-page report on potential alternative financing mechanisms for low-carbon resilience initiatives in the city.",
      "Contributed research and analysis focused on the Montreal Protocol to 188-page compliance report on commitments of G7 member countries.",
      "Included a course on using qualitative and quantitative methods to conduct research for policy purposes, working with R and RStudio.",
    ],
  },
  {
    name: "ICRI",
    value: "ICRI",
    time: "2013-2015",
    link: "https://www.icrichild.org/",
    position: "Program Associate",
    technologies: ["Squarespace", "Photoshop", "Illustrator"],
    content: [
      "Wrote and curated social media content and developed new digital strategy, resulting in increase in website traffic x2, in Facebook likes x5, and Twitter followers x8.",
      "Designed and managed new website using Squarespace, resulting in increased daily web traffic, newsletter signups, and number of inquiries about consulting services.",
      "Designed brochures, fact sheets, advocacy materials, and other graphic content with Adobe Photoshop and Illustrator.",
    ],
  },
  {
    name: "UC Davis",
    value: "UC Davis",
    time: "2007-2011",
    link: "https://www.ucdavis.edu/",
    position: "Student",
    content: [
      "I double majored in History and International Relations at UC Davis. I also studied abroad for a semester at the University of Melbourne, and for a summer in Geneva, where I studied global inquality at the University of Geneva.",
    ],
  },
];

interface projectsItems {
  name: string;
  description: string[];
  demo?: string;
  article?: string;
  source?: string;
  technologies: string[];
  img: string;
}

export const projectItems: projectsItems[] = [
  {
    name: "Smile Train Annual Report",
    description: [
      "I designed Smile Train's online annual report in Figma, and built it out using React, Tailwind, and CSS animations.",
      "I worked with stakeholders across the organization to inform design decisions and gather requirements based on technical and UI/UX needs.",
    ],
    demo: "https://annualreport.smiletrain.org/2022",
    article: "",
    source: "",
    technologies: ["React", "Tailwind", "Figma"],
    img: "/project-st-report.png",
  },
  {
    name: "Codelingo",
    description: [
      "A Duolingo-like progressive web app that quizzes you on your Javascript knowledge, and lets you compete with friends and rack up points to land on a live leaderboard.",
      "I built this with a group of 4, and I focused on the frontend build out and design, using React, Redux, and CSS. The backend was built with Firebase's Realtime Database.",
    ],

    demo: "",
    article: "",
    source: "https://github.com/code-lingo/code-lingo",
    technologies: ["Firebase", "React", "Redux", "Heroku"],
    img: "/codeLingoDesktop.png",
  },

  {
    name: "Planet Plant",
    description: [
      "A fully deployed e-commerce website where users can buy plants and pay through Stripe, built in a group.",
      "I designed and styled the frontend with CSS and implemented the component flow using React.",
      "We configured authentication with OAuth and a payment system with Stripe's API.",
    ],
    source: "https://github.com/OxNeptune/graceShopper",
    demo: "",
    article: "",
    technologies: [
      "React",
      "Redux",
      "PostgreSQL",
      "Express",
      "Node.js",
      "OAuth",
      "Stripe API",
    ],
    img: "",
  },
  // {
  //   name: "Grand Slam Weather Analysis",
  //   description:
  //    [ "A project that analyzing the weather trends during tennis Grand Slams.", "I scraped data from Wikipedia with Python and used the .... API to get data for analysis"],
  //   source: "link",
  //   technologies: [
  //     "React",
  //     "Figma",
  //     "SCSS",
  //     "React",
  //     "Figma",
  //     "SCSS",
  //     "React",
  //     "Figma",
  //     "SCSS",
  //   ],
  //   img: "/project01.jpeg",
  // },
];
