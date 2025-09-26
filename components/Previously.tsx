import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { experience as tabs } from "@/data/data";
import SeparatorHeader from "./SeparatorHeader";

const Previously = () => {
  return (
    <section className="non-hero-section">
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
          defaultValue={tabs[0].value}
          className="flex items-start justify-center sm:flex-row"
        >
          <TabsList className="border-foreground my-4 flex h-auto flex-wrap border-1 sm:my-0 sm:basis-1/4 sm:flex-col sm:items-end sm:border-0">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="hover:border-foreground hover:bg-background hover:text-foreground mx-1 my-1 basis-1/2 cursor-pointer hover:border sm:my-1 sm:basis-full"
              >
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="text-muted-foreground flex items-center justify-center font-medium sm:basis-3/4 sm:pt-[7px] sm:pl-4">
            {tabs.map(
              ({
                value,
                time,
                link,
                content,
                name,
                position,
                technologies,
              }) => (
                <TabsContent key={value} value={value}>
                  <h4 className="mb-0 text-foreground/75">{time}</h4>
                  <h3 className="mb-6">
                    {position} @{" "}
                    <a target="_blank" className="hover-underline-outer group" href={link}>
                      <span className="hover-underline-inner">{name}</span>
                    </a>
                  </h3>
                  <ul className="*:mb-6 *:last:mb-0">
                    {content.map((item, i) => (
                      <li key={i} className="">
                        {item}
                      </li>
                    ))}
                  </ul>

                  {technologies && (
                    <ul className="mt-6 flex flex-wrap">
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
