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

          <React.Fragment key={id}>
            {!img ? (
              <div className="mb-6 rounded-2xl">
                <div className="bg-project-card/75 rounded-b-2xl p-6 backdrop-blur-sm sm:basis-[50%] rounded-2xl sm:p-10 sm:drop-shadow-lg sm:drop-shadow-black/60">
                  <div className="mb-4">
                    <h3 className="mb-4">{name}</h3>
                    <ul className="*:mb-6 *:last:mb-0">
                      {description.map((item, i) => (
                        <li key={i} className="">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4 flex flex-wrap [&_p]:mr-6 [&_p]:mb-2 [&_p]:last:mr-0">
                    {article && (
                      <p>
                        <a target="_blank" className="group hover-underline-outer" href={article}>
                          <span className="hover-underline-inner">Article</span>{" "}
                          ↗
                        </a>
                      </p>
                    )}

                    {source && (
                      <p>
                        <a target="_blank" className="group hover-underline-outer" href={source}>
                          <span className="hover-underline-inner">Source</span> ↗
                        </a>
                      </p>
                    )}
                    {demo && (
                      <p>
                        <a target="_blank" className="group hover-underline-outer" href={demo}>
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
            ) : (
              <div className="mb-6 rounded-2xl sm:flex">
                {/* Image Section */}
                <div className="sm:my-8 sm:mr-[-10%] sm:basis-[60%] rounded-t-2xl sm:rounded-2xl">
                  <Image
                    alt={name}
                    quality={100}
                    src={img}
                    width={0}
                    height={0}
                    sizes="100dvw"
                    style={{
                      width: "100%",
                      height: "auto",
                      objectFit: "cover",
                      overflow: "hidden",
                      borderRadius: "inherit",
                    }}
                  ></Image>
                  <div className="mt-[-10%] hidden sm:mt-0 sm:mr-[16%] sm:block sm:pt-3">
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
                <div className="bg-project-card/75 rounded-b-2xl p-6 backdrop-blur-sm sm:basis-[50%] sm:rounded-2xl sm:p-10 sm:drop-shadow-lg sm:drop-shadow-black/60">
                  <div className="mb-4">
                    <h3 className="mb-4">{name}</h3>
                    {/* <p className="mb-4 italic">{description}</p> */}
                    <ul className="*:mb-6 *:last:mb-0">
                      {description.map((item, i) => (
                        <li key={i} className="">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* <div className="mb-4 flex flex-wrap [&_p]:mr-4 [&_p]:mb-2"> */}

                  <div className="mb-4 flex flex-wrap [&_p]:mr-6 [&_p]:mb-2 [&_p]:last:mr-0">
                    {article && (
                      <p>
                        <a
                          target="_blank" className="group hover-underline-outer"
                          href={article}
                        >
                          <span className="hover-underline-inner">Article</span>{" "}
                          ↗
                        </a>
                      </p>
                    )}

                    {source && (
                      <p>
                        <a
                          target="_blank" className="group hover-underline-outer"
                          href={source}
                        >
                          <span className="hover-underline-inner">Source</span>{" "}
                          ↗
                        </a>
                      </p>
                    )}
                    {demo && (
                      <p>
                        <a target="_blank" className="group hover-underline-outer" href={demo}>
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
            )}
          </React.Fragment>
        ),
      )}
    </section>
  );
};

export default Projects;
