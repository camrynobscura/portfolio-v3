import React from "react";
import Image from "next/image";
import SeparatorHeader from "./SeparatorHeader";
import { projectItems } from "@/data/data";

const Projects = () => {
  return (
    <section className="non-hero-section">
      {/* Header */}
      <SeparatorHeader title={"Projects"} />

      {projectItems.map(
        (
          { name, description, demo, article, source, technologies, img },
          id,
        ) => (
          <div key={id} className="mb-6 sm:flex rounded-2xl">
            {/* Image Section */}
            <div className="sm:mr-[-10%] sm:basis-[60%] sm:my-8">
              <Image
                alt={name}
                quality={100}
                src={img}
                width={0}
                height={0}
                sizes="100dvw"
                style={{ width: "100%", height: "auto", objectFit: "cover", borderRadius: "16px" }}
              ></Image>
              <div className="sm:pt-3 sm:mr-[16%] mt-[-10%] sm:mt-0 hidden sm:block">
                {technologies && (
                <ul className="flex flex-wrap">
                  {technologies.map((item: string, i: number) => (
                    <li key={i} className="technology-pill">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              </div>
            </div>

            {/* Text Section */}
            <div className="bg-foreground/6 rounded-b-2xl p-6 backdrop-blur-sm sm:basis-[50%] sm:rounded-2xl sm:bg-stone-700/70 sm:p-10 sm:drop-shadow-black/60 sm:drop-shadow-lg">
              <div className="mb-4">
                <h3 className="mb-4">{name}</h3>
                <p>{description}</p>
              </div>
              {/* <div className="mb-4 flex flex-wrap [&_p]:mr-4 [&_p]:mb-2"> */}

              <div className="mb-4 flex flex-wrap [&_p]:mr-6 [&_p]:last:mr-0  [&_p]:mb-2">
                {article && (
                  <p>
                    <a className="group hover-underline-outer" href={article}>
                      <span className="hover-underline-inner">Article</span> ↗
                    </a>
                  </p>
                )}

                {source && (
                  <p>
                    <a className="group hover-underline-outer" href={source}>
                      <span className="hover-underline-inner">Source</span> ↗
                    </a>
                  </p>
                )}
                {demo && (
                  <p>
                    <a className="group hover-underline-outer" href={demo}>
                      <span className="hover-underline-inner">Demo</span> ↗
                    </a>
                  </p>
                )}
              </div>

              {technologies && (
                <ul className="flex flex-wrap sm:hidden">
                  {technologies.map((item: string, i: number) => (
                    <li key={i} className="technology-pill">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ),
      )}
    </section>
  );
};

export default Projects;
