import SeparatorHeader from "./SeparatorHeader";
import { projects } from "@/data/data";
import { parseLinks } from "@/lib/parseLinks";
import Image, { type StaticImageData } from "next/image";

const TechPills = ({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) => (
  <ul aria-label="Technologies used" className={`flex flex-wrap ${className}`}>
    {items.map((item) => (
      <li key={item} className="technology-pill">
        {item}
      </li>
    ))}
  </ul>
);

const ProjectLink = ({
  href,
  label,
  project,
}: {
  href: string;
  label: string;
  project: string;
}) => (
  <p>
    <a
      rel="noopener noreferrer"
      target="_blank"
      className="group hover-underline-outer"
      href={href}
    >
      <span className="hover-underline-inner">{label}</span>
      <span className="sr-only"> — {project}</span>
    </a>
  </p>
);

const ProjectImage = ({
  img,
  alt,
  name,
  demo,
}: {
  img: StaticImageData;
  alt?: string;
  name: string;
  demo?: string;
}) => {
  const image = (
    <Image
      alt={alt ?? `Screenshot of ${name}`}
      src={img}
      placeholder="blur"
      sizes="100dvw"
      style={{
        width: "100%",
        height: "auto",
        objectFit: "cover",
        overflow: "hidden",
        borderRadius: "inherit",
      }}
    />
  );

  return demo ? (
    <a
      href={demo}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden="true"
      tabIndex={-1}
      className="block rounded-t-xl sm:rounded-xl"
    >
      {image}
    </a>
  ) : (
    image
  );
};

const Projects = () => {
  return (
    <section aria-label="Projects" className="non-hero-section" id="projects">
      {/* Header */}
      <SeparatorHeader title={"Projects"} />

      {projects
        .filter((item) => item.visibility === "home")
        .map(
          (
            {
              name,
              description,
              demo,
              article,
              source,
              technologies,
              img,
              alt,
              time,
            },
            id,
          ) => (
            <div
              key={id}
              className={`rounded-xl mb-10 last:mb-0 sm:mb-12 sm:last:mb-0  ${img ? "sm:flex" : ""}`}
            >
              {/* Image Section */}
              {img && (
                <div className="rounded-t-xl brightness-80 hover:brightness-90 sm:my-8 sm:mr-[-5%] sm:basis-[50%] sm:rounded-xl">
                  <ProjectImage img={img} alt={alt} name={name} demo={demo} />
                </div>
              )}

              {/* Text Section */}
              <div
                className={`flex h-auto flex-col justify-between rounded-b-xl p-6 backdrop-blur-sm sm:basis-[55%] sm:rounded-xl sm:p-10 sm:drop-shadow-lg sm:drop-shadow-black/20 ${
                  img ? "bg-project-card/90" : "bg-project-card/75 rounded-xl"
                }`}
              >
                <div className="mb-6">
                  <p className="text-foreground/75 mb-0 text-sm leading-tight">
                    {time}
                  </p>

                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="mb-2">
                      {demo || source ? (
                        <a
                          href={demo ?? source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group hover-underline-outer link-arrow"
                        >
                          <span className="hover-underline-inner">{name}</span>
                        </a>
                      ) : (
                        name
                      )}
                    </h3>
                    {source && (
                      <a
                        className="text-foreground hover:text-primary mb-2 transition-colors"
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${name} on GitHub`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          width="18"
                          height="18"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                        </svg>
                      </a>
                    )}
                  </div>

                  <div className="*:mb-4 *:last:mb-0">
                    {description.map((item, i) => (
                      <p key={i}>{parseLinks(item)}</p>
                    ))}
                  </div>
                </div>

                {/*
                <div className="mb-4 flex flex-wrap [&_p]:mr-4 [&_p]:mb-2 [&_p]:last:mr-0">
                  {article && (
                    <ProjectLink
                      href={article}
                      label="Article"
                      project={name}
                    />
                  )}
                  {source && (
                    <ProjectLink href={source} label="Code" project={name} />
                  )}
                  {demo && (
                    <ProjectLink href={demo} label="Site" project={name} />
                  )}
                </div> */}

                <div>{technologies && <TechPills items={technologies} />}</div>
              </div>
            </div>
          ),
        )}
    </section>
  );
};

export default Projects;
