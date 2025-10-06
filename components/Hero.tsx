import React from "react";
import Image from "next/image";
import { personalLinks } from "@/data/data";

const Hero = () => {
  const { email, github, linkedin, resume } = personalLinks;

  return (
    <section className="flex min-h-dvh max-w-4xl flex-col p-4 sm:flex-row sm:items-center sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center">
        {/* hero image */}
        <div className="pb-6 sm:basis-1/2 sm:pr-3 sm:pb-0 sm:pt-[6px] sm:self-start ">
          <Image
            src="/profile.jpg"
            width={0}
            height={0}
            sizes="100dvw"
            style={{ width: "100%", height: "auto", objectFit: "cover", borderRadius: "16px"  }}
            quality={100}
            alt="Photo of Camryn Pearson"
          ></Image>
        </div>

        {/* intro text */}
        <div className="pl-0 *:mb-6 *:last:mb-0 sm:basis-1/2 sm:pl-3">
          <h1>Hi, I&apos;m Camryn.</h1>

          <div className="*:mb-6 *:last:mb-0">
            {/* <p>
              Hi! I&apos;m a software engineer passionate about creating engaging experiences, fostering social connection, and provoking conversations through my work.
            </p> */}
            <p>
              I&apos;m a Brooklyn-based designer and developer who loves building beautiful and accessible websites. I especially enjoy working with React, Javascript, CSS/SCSS, and Postgres, and am currently seeking a diverse and innovative team working on projects that enrich the world.
            </p>
          </div>

          <div>
            <p><span className="font-[600]">Currently:</span> Open to Opportunities</p>
            <p><span className="font-[600]">Based In:</span> Brooklyn, NY</p>
          </div>

          <div className="flex [&_p]:mb-2">
            <div className="basis-1/2">
              <p>
                <a className="group hover-underline-outer" href={email}>
                  <span className="hover-underline-inner">Say Hi</span> ↗
                </a>
              </p>

              <p>
                <a
                  target="_blank"
                  className="group hover-underline-outer"
                  href={resume}
                >
                  <span className="hover-underline-inner">Resume</span> ↗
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
                  <span className="hover-underline-inner">LinkedIn</span> ↗
                </a>
              </p>

              <p>
                <a
                  target="_blank"
                  className="group hover-underline-outer"
                  href={github}
                >
                  <span className="hover-underline-inner">Github</span> ↗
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
