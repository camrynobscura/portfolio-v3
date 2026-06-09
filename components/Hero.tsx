import React from "react";
import Image from "next/image";
import { personalLinks } from "@/data/data";

const Hero = () => {
  const { email, github, linkedin, resume } = personalLinks;

  return (
    <section className="flex min-h-[100dvh] max-w-4xl flex-col p-4 sm:flex-row sm:items-center sm:p-6">
      <div className="flex flex-col-reverse sm:flex-row sm:items-center">
        {/* hero image */}
        <div className="min-h-[100%] sm:min-h-[auto] sm:basis-1/2 sm:self-start sm:pt-[6px] sm:pr-6 sm:pb-0 sm:p-10 mix-blend-screen">
          <Image
            src="/glitch.gif"
            width={0}
            height={0}
            sizes="100dvw"
            style={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              borderRadius: "12px",
            }}
            quality={100}
            alt="Photo of Camryn Pearson"
          ></Image>
        </div>

        {/* intro text */}
        <div className="pl-0 *:mb-6 *:last:mb-0 sm:basis-1/2 sm:pl-3 sm:pt-0 sm:pb-0 pt-6 pb-10">
          <h1>Hi, I&apos;m Camryn.</h1>

          <div className="*:mb-6 *:last:mb-0">
            <p>
              I&apos;m an experienced Brooklyn-based designer and developer who loves
              building beautiful and accessible websites&mdash;I especially
              love working with React, Javascript, CSS/SCSS, Next.js, and PostgreSQL.
            </p>
            <p>
              I&rsquo;m currently seeking a diverse and collaborative team
              working on projects that are helping enrich the world. Feel free
              to <a className="inline-link" href={email}>reach out</a> if this sounds like your team or a team you know, if
              have any questions about my projects, or if you just want to say
              hi!
            </p>
          </div>

          <div className="flex [&_p]:mb-2">
            <div className="basis-1/2">
              <p>
                <a className="group hover-underline-outer" href={email}>
                  <span className="hover-underline-inner pr-1">Contact</span>↗
                </a>
              </p>

              <p>
                <a
                  target="_blank"
                  className="group hover-underline-outer"
                  href={resume}
                >
                  <span className="hover-underline-inner pr-1">Resume</span>↗
                </a>
              </p>
            </div>
            <div className="basis-1/2">
              <p>
                <a
                  target="_blank"
                  className="group hover-underline-outer"
                  href={linkedin}
                >
                  <span className="hover-underline-inner pr-1">LinkedIn</span>↗
                </a>
              </p>

              <p>
                <a
                  target="_blank"
                  className="group hover-underline-outer"
                  href={github}
                >
                  <span className="hover-underline-inner pr-1">Github</span>↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
