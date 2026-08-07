import Image from "next/image";
import SeparatorHeader from "./SeparatorHeader";
import { projectItems } from "@/data/data";
import { parseLinks } from "@/lib/parseLinks";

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

const Projects = () => {
  return (
    <section aria-label="Projects" className="non-hero-section" id="projects">
      {/* Header */}
      <SeparatorHeader title={"Projects"} />

      {projectItems.filter((item) => item.visibility === "home").map(
        (
          { name, description, demo, article, source, technologies, img, alt },
          id,
        ) => (
          <div key={id} className={`mb-6 rounded-xl ${img ? "sm:flex" : ""}`}>
            {/* Image Section */}
            {img && (
              <div className="rounded-t-xl sm:my-8 sm:mr-[-10%] sm:basis-[60%] sm:rounded-xl">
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
                <div className="mt-[-10%] hidden sm:mt-0 sm:mr-[16%] sm:block sm:pt-3">
                  {technologies && <TechPills items={technologies} />}
                </div>
              </div>
            )}

            {/* Text Section */}
            <div
              className={`rounded-b-xl p-6 backdrop-blur-sm sm:basis-[50%] sm:rounded-xl sm:p-10 sm:drop-shadow-lg sm:drop-shadow-black/20 ${
                img ? "bg-project-card/95" : "bg-project-card/75 rounded-xl"
              }`}
            >
              <div className="mb-4">
                <h3 className="mb-4">{name}</h3>
                <div className="*:mb-6 *:last:mb-0">
                  {description.map((item, i) => (
                    <p key={i}>{parseLinks(item)}</p>
                  ))}
                </div>
              </div>

              <div className="mb-4 flex flex-wrap [&_p]:mr-6 [&_p]:mb-2 [&_p]:last:mr-0">
                {article && (
                  <ProjectLink href={article} label="Article" project={name} />
                )}
                {source && (
                  <ProjectLink href={source} label="Source" project={name} />
                )}
                {demo && (
                  <ProjectLink href={demo} label="Live" project={name} />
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
