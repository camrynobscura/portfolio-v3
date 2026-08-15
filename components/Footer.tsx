import React from "react";
import { personalLinks } from "@/data/data";

const Footer = () => {
  const { email, github, linkedin, resume } = personalLinks;

  return (
    <footer className="non-hero-section flex flex-col items-center justify-center">
      <p className="mb-2 text-primary">* * *</p>

      <ul
        aria-label="Contact and profile links"
        className="mb-4 flex flex-wrap justify-center [&_li]:px-2 [&_li]:py-1"
      >
        <li>
          <a className="group hover-underline-outer" href={email}>
            <span className="hover-underline-inner">Contact</span>
          </a>
        </li>
        <li>
          <a
            rel="noopener noreferrer"
            target="_blank"
            className="group hover-underline-outer"
            href={resume}
          >
            <span className="hover-underline-inner">Resume</span>
          </a>
        </li>
        <li>
          <a
            rel="noopener noreferrer"
            target="_blank"
            className="group hover-underline-outer"
            href={linkedin}
          >
            <span className="hover-underline-inner">LinkedIn</span>
          </a>
        </li>
        <li>
          <a
            rel="noopener noreferrer"
            target="_blank"
            className="group hover-underline-outer"
            href={github}
          >
            <span className="hover-underline-inner">Github</span>
          </a>
        </li>
      </ul>
      <p className="text-foreground/60 text-center text-sm">
        Made with &lt;3 in Brooklyn
      </p>
      <p className="mt-3 text-primary">* * *</p>

    </footer>
  );
};

export default Footer;
