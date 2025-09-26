import React from "react";
import SeparatorHeader from "./SeparatorHeader";
import { personalLinks } from "@/data/data";

const Footer = () => {
  const { email, github, linkedin, resume } = personalLinks;

  return (
    <section className="non-hero-section pt-10">
      {/* <SeparatorHeader title={"Contact & Links"} /> */}

      {/* <div className="mb-6 flex flex-wrap justify-start sm:justify-center [&_p]:basis-1/2 [&_p]:pb-2 sm:[&_p]:basis-auto sm:[&_p]:pr-8"> */}
      <div className="mb-6 flex flex-wrap justify-center [&_p]:px-4 [&_p]:py-1">
        <p>
          <a className="group hover-underline-outer" href={email}>
            <span className="hover-underline-inner">Email</span> ↗
          </a>
        </p>

        <p>
          <a target="_blank" className="group hover-underline-outer" href={resume}>
            <span className="hover-underline-inner">Resume</span> ↗
          </a>
        </p>

        <p>
          <a target="_blank" className="group hover-underline-outer" href={linkedin}>
            <span className="hover-underline-inner">LinkedIn</span> ↗
          </a>
        </p>

        <p>
          <a target="_blank" className="group hover-underline-outer" href={github}>
            <span className="hover-underline-inner">Github</span> ↗
          </a>
        </p>
      </div>

      <div className="flex justify-center">
        <p className="text-foreground/60 text-center">
          Made with &lt;3 (and Figma, Next.js, and Vercel) in Brooklyn.
        </p>
      </div>
    </section>
  );
};

export default Footer;

//  <section className='max-w-4xl flex flex-row w-full space-x-1 my-4'>
