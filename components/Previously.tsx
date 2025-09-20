import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { experience as tabs } from '@/data/data';

const Previously = () => {
  return (
    <section className='max-w-4xl flex flex-col p-6'>
      {/* Header */}
      <div className='relative flex py-5 items-center'>
        <h2 className='pr-4'>Previously</h2>
        <div className="flex-grow border-t border-2 border-foreground"></div>
      </div>

      {/* <div className='relative flex py-5 items-center'>
        <h2 className='pr-2'>Previously</h2>
        <div className="flex-grow border-t border-2 border-foreground"></div>
      </div> */}

      {/* Content */}
      <div>

        <Tabs
          orientation="vertical"
          defaultValue={tabs[0].value}
          className="flex sm:flex-row items-start justify-center "
        >

          <TabsList className="flex sm:flex-col flex-wrap sm:items-end h-auto sm:basis-1/4">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="basis-3xs m-1 sm:basis-full cursor-pointer hover:border hover:border-primary hover:bg-primary hover:text-background">
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center justify-center font-medium text-muted-foreground sm:basis-3/4 sm:pl-4 sm:pt-[7px]">
            {tabs.map(({ value, time, link, content, name, position, technologies }) => (
              <TabsContent
                key={value}
                value={value}
                className="">
                <h4 className='mb-0'>{time}</h4>
                <h3 className='mb-4 hover-underline-outer group'>{position} at <span className='hover-underline-inner'><a href={link}>{name}</a></span></h3>
                <ul className='*:mb-4 *:last:mb-0 list-disc list-inside'>
                  {content.map((item, i) => (
                    <li key={i} className="">
                      {item}
                    </li>
                  ))}
                </ul>

               {technologies && <ul className='flex mt-6'>
                  {technologies.map((item: string, i: number) => (
                    <li key={i} className="technology-pill">
                      {item}
                    </li>
                  ))}
                </ul>}

              </TabsContent>
            ))}
          </div>

        </Tabs>

      </div>
    </section>
  )
}

export default Previously
