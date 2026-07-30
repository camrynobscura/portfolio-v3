import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { experience as tabs } from "@/data/data";
import SeparatorHeader from "./SeparatorHeader";
import { parseLinks } from "@/lib/parseLinks";
const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

const Previously = () => {
  return (
    <section
      aria-label="Previous Work History"
      className="non-hero-section"
      id="previously"
    >
      {/* Header */}
      <SeparatorHeader title={"Previously"} />

      {/* <div className='relative flex py-5 items-center'>
        <h2 className='pr-2'>Previously</h2>
        <div className="flex-grow border-t border-2 border-foreground"></div>
      </div> */}

      {/* Content */}
      <div>
        <Tabs
          orientation="vertical"
          defaultValue={slug(tabs[0].name)}
          className="flex items-start justify-center sm:flex-row"
        >
          <TabsList
            aria-label="Experience"
            className="border-foreground mb-4 flex h-auto flex-wrap border-1 sm:my-0 sm:basis-1/4 sm:flex-col sm:items-end sm:border-0"
          >
            {tabs.map((tab) => (
              <TabsTrigger
                key={slug(tab.name)}
                value={slug(tab.name)}
                className="hover:border-foreground hover:bg-background hover:text-foreground mx-1 my-1 basis-1/2 cursor-pointer pt-1.5 hover:border sm:my-1 sm:basis-full"
              >
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center justify-center sm:basis-3/4 sm:pt-[7px] sm:pl-4">
            {tabs.map(
              ({ time, link, content, name, position, technologies }) => (
                <TabsContent key={slug(name)} value={slug(name)}>
                  <p className="text-foreground/75 mb-0 text-sm leading-tight">
                    {time}
                  </p>
                  <h3 className="mb-4">
                    {position} @{" "}
                    <a
                      rel="noopener noreferrer"
                      target="_blank"
                      className="hover-underline-outer group"
                      href={link}
                    >
                      <span className="hover-underline-inner">{name}</span>
                    </a>
                  </h3>
                  <div className="*:mb-6 *:last:mb-0">
                    {content.map((item, i) => (
                      <p key={i}>{parseLinks(item)}</p>
                    ))}
                  </div>

                  {technologies && (
                    <ul
                      aria-label="Technologies used"
                      className="mt-6 flex flex-wrap"
                    >
                      {technologies.map((item: string, i: number) => (
                        <li key={i} className="technology-pill">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </TabsContent>
              ),
            )}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default Previously;
