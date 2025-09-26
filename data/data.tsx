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
    technologies: ["Javascript", "CSS/SCSS", "HTML", "React", "Figma", "Tailwind", "Typescript"],
    content: [
      "As the web team’s only dedicated frontend developer I designed, coded, and maintained website content on Smile Train’s domestic and international sites on Drupal, using HTML, CSS/SCSS, and Javascript, ensuring responsive design and standardized UI.",
      "Built and designed an app that generates email signatures with React, which was deployed to staff of 150+ employees.",
      "Designed 2023 online annual report using Figma, and built out using React and Tailwind, while working with with internal stakeholders to gather requirements based on technical and UI/UX needs.",
    ],
  },
  {
    name: "Grace Hopper Academy",
    value: "Grace Hopper Academy",
    time: "2018-2019",
    link: "https://www.gracehopper.com/",
    position: "Student",
    content: [
      "Immersive 4-month fullstack software development bootcamp focused on Javascript, Node, React, Redux, Express, and PostgreSQL.",
      "Built and designed an app that generates email signatures with React, which was deployed to staff of 150+ employees.",
      "Designed 2023 online annual report↗ using Figma, and built out using React and Tailwind, while working with with internal stakeholders to gather requirements based on technical and UI/UX needs.",
    ],
  },
  {
    name: "Human Rights Watch",
    value: "Human Rights Watch",
    time: "2016",
    link: "https://www.hrw.org/",
    position: "Health & Human Rights Division Intern",
    content: [
      "As the web team’s only dedicated frontend developer I designed, coded, and maintained website content on Smile Train’s domestic and international sites on Drupal, using HTML, CSS/SCSS, and Javascript, ensuring responsive design and standardized UI.",
      "Built and designed an app that generates email signatures with React, which was deployed to staff of 150+ employees.",
      "Designed 2023 online annual report↗ using Figma, and built out using React and Tailwind, while working with with internal stakeholders to gather requirements based on technical and UI/UX needs.",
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
      "Worked with the City of Toronto of a Graduate Consultant to research and develop 40-page report on potential alternative financing mechanisms for low-carbon resilience initiatives in Toronto.",
      "Contributed research and analysis focused on the Montreal Protocol to 188-page compliance report on commitments of G7 member countries.",
      "Included a course on using qualitative and quantitative methods to conduct research for policy purposes, working with R and RStudio."
    ],
  },
  {
    name: "ICRI",
    value: "ICRI",
    time: "2019-2023",
    link: "https://www.smiletrain.org",
    position: "Student",
    technologies: ["Squarespace"],
    content: [
      "As the web team’s only dedicated frontend developer I designed, coded, and maintained website content on Smile Train’s domestic and international sites on Drupal, using HTML, CSS/SCSS, and Javascript, ensuring responsive design and standardized UI.",
      "Built and designed an app that generates email signatures with React, which was deployed to staff of 150+ employees.",
      "Designed 2023 online annual report↗ using Figma, and built out using React and Tailwind, while working with with internal stakeholders to gather requirements based on technical and UI/UX needs.",
    ],
  },
  {
    name: "UC Davis",
    value: "UC Davis",
    time: "2007-2011",
    link: "https://www.ucdavis.edu/",
    position: "Student",
    content: [
      "As the web team’s only dedicated frontend developer I designed, coded, and maintained website content on Smile Train’s domestic and international sites on Drupal, using HTML, CSS/SCSS, and Javascript, ensuring responsive design and standardized UI.",
      "Built and designed an app that generates email signatures with React, which was deployed to staff of 150+ employees.",
      "Designed 2023 online annual report↗ using Figma, and built out using React and Tailwind, while working with with internal stakeholders to gather requirements based on technical and UI/UX needs.",
    ],
  },
];

interface projectsItems {
  name: string;
  description: string;
  demo?: string;
  article?: string;
  source?: string;
  technologies: string[];
  img: string;
}

export const projectItems: projectsItems[] = [
  {
    name: "Smile Train Annual Report",
    description:
      "I designed and built Smile Train’s 2023 Annual Report, working with a stakeholders across the organization to inform design decisions.",
    demo: "link",
    article: "link",
    source: "https://annualreport.smiletrain.org/2022",
    technologies: ["React", "Figma", "SCSS"],
    img: "/project01.jpeg",
  },
  {
    name: "Codelingo",
    description:
      "Collaborated with 4-person team to build an app (React, Reduct, Google Firebase) that uses quiz games to teach users Javascript. Collaborated with 4-person team to build an app (React, Reduct, Google Firebase)",
    demo: "link",
    article: "link",
    source: "link",
    technologies: ["Express", "Firebase", "React", "Postgres"],
    img: "/codeLingoDesktop.png",
  },
  {
    name: "Grand Slam Weather Analysis",
    description:
      "I designed and built Smile Train’s 2023 Annual Report, working with a number of",
    source: "link",
    technologies: [
      "React",
      "Figma",
      "SCSS",
      "React",
      "Figma",
      "SCSS",
      "React",
      "Figma",
      "SCSS",
    ],
    img: "/project01.jpeg",
  },
];
