import React from "react";
import Image from "next/image";
import SeparatorHeader from "./SeparatorHeader";
import { projectItems } from "@/data/data";

const Projects = () => {
  return (
    <section className="flex max-w-4xl flex-col p-6">

      {/* Header */}
      <SeparatorHeader title={'Projects'} />

      {projectItems.map(
        (
          { name, description, demo, article, source, technologies, img },
          id,
        ) => (
          <div key={id} className="mb-6 sm:flex">

            {/* Image Section */}
            <div className="overflow-hidden rounded-t-2xl sm:my-auto sm:mr-[-10%] sm:basis-2/3 sm:rounded-2xl">
              <Image
                alt="Codelingo"
                src={img}
                width={0}
                height={0}
                sizes="100dvw"
                style={{ width: "100%", height: "auto", objectFit: "cover" }}
              ></Image>
            </div>

            {/* Text Section */}
            <div className="bg-foreground/6 sm:bg-stone-700/70 rounded-b-2xl p-6 backdrop-blur-sm sm:basis-2/3 sm:rounded-2xl sm:p-10">
              <div className="mb-4">
                <h3 className="mb-4">{name}</h3>
                <p>{description}</p>
              </div>

              <div className="mb-6 flex flex-wrap [&_p]:mr-4 [&_p]:mb-2">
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
        ),
      )}
    </section>
  );
};

export default Projects;
