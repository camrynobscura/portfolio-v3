import React from "react";
import { personalLinks } from "@/data/data";

const Hero = () => {
  const { email, github, linkedin, resume } = personalLinks;

  return (
    <section
      aria-label="Introduction"
      className="flex min-h-[100dvh] max-w-4xl flex-col p-4 sm:flex-row sm:items-center sm:p-6"
    >
      <div className="flex min-h-min flex-col sm:flex-row sm:items-center">
        {/* hero image */}
        <div className="h-auto pb-4 pt-0.5 mix-blend-screen motion-reduce:mix-blend-normal sm:basis-1/2 sm:self-start sm:pt-3.5 sm:pr-6 sm:pb-0">
          <picture>
            <source
              srcSet="/profile.jpg"
              media="(prefers-reduced-motion: reduce)"
            />
            <img
              src="/glitch.gif"
              alt="Portrait of Camryn Pearson"
              fetchPriority="high"
              style={{
                width: "100%",
                height: "350px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          </picture>
        </div>

        {/* intro text */}
        <div className="pl-0 *:last:mb-0 sm:basis-1/2 sm:pl-3">
          <h1 className="mb-3">Hi, I&rsquo;m Camryn.</h1>

          <div className="*:mb-6 *:last:mb-0 mb-6">
            <p>
              I&rsquo;m a developer based in Brooklyn, working at
              the intersection of design, code, and data visualization. I build
              accessible and  mission-driven digital experiences with React, Typescript, and CSS.
            </p>
            <p>
              Currently looking for a collaborative team doing work that
              matters. Feel free to{" "}
              <a className="inline-link" href={email}>
                reach out
              </a>{" "}
              if that sounds like you, or if you just want to say hi.
            </p>
          </div>

          <ul
            aria-label="Contact and profile links"
            className="grid grid-flow-col grid-rows-2 [&_li]:mb-2"
          >
            <li>
              <a
                className="group hover-underline-outer link-arrow"
                href={email}
              >
                <span className="hover-underline-inner">Contact</span>
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="group hover-underline-outer link-arrow"
                href={resume}
              >
                <span className="hover-underline-inner">Resume</span>
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="group hover-underline-outer link-arrow"
                href={linkedin}
              >
                <span className="hover-underline-inner">LinkedIn</span>
              </a>
            </li>
            <li>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="group hover-underline-outer link-arrow"
                href={github}
              >
                <span className="hover-underline-inner">Github</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
