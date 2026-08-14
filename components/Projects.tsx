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
            <div key={id} className={`mb-6 rounded-xl ${img ? "sm:flex" : ""}`}>
              {/* Image Section */}
              {img && (
                <div className="rounded-t-xl hover:brightness-90 brightness-80 sm:my-8 sm:mr-[-5%] sm:basis-[60%] sm:rounded-xl">
                  <ProjectImage img={img} alt={alt} name={name} demo={demo} />
                  <div className="mt-[-10%] hidden sm:mt-0 sm:mr-[16%] sm:block sm:pt-3">
                    {technologies && <TechPills items={technologies} />}
                  </div>
                </div>
              )}

              {/* Text Section */}
              <div
                className={`h-full rounded-b-xl p-6 backdrop-blur-sm sm:basis-[55%] sm:rounded-xl sm:p-10 sm:drop-shadow-lg sm:drop-shadow-black/20 ${
                  img ? "bg-project-card/95" : "bg-project-card/75 rounded-xl"
                }`}
              >
                <div className="mb-4">
                  <p className="text-foreground/75 mb-0 text-sm leading-tight">
                    {time}
                  </p>
                  <h3 className="mb-2">{name}</h3>
                  <div className="*:mb-4 *:last:mb-0">
                    {description.map((item, i) => (
                      <p key={i}>{parseLinks(item)}</p>
                    ))}
                  </div>
                </div>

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
                </div>

                {technologies && (
                  <TechPills
                    items={technologies}
                    className={img ? "sm:hidden" : ""}
                  />
                )}
              </div>
            </div>
          ),
        )}
    </section>
  );
};

export default Projects;
