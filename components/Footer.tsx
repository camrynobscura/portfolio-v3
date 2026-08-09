import React from "react";
import { personalLinks } from "@/data/data";

const Footer = () => {
  const { email, github, linkedin, resume } = personalLinks;

  return (
    <footer className="non-hero-section">
      <ul
        aria-label="Contact and profile links"
        className="mb-6 flex flex-wrap justify-center [&_li]:px-2 [&_li]:py-1"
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

      <div className="flex justify-center flex-col">
        <p className="text-foreground/60 text-center text-sm">
          Made with &lt;3 in Brooklyn
        </p>
        <p className="text-foreground/60 text-center text-sm">
          Copywrite Camryn Pearson
        </p>
      </div>
    </footer>
  );
};

export default Footer;
