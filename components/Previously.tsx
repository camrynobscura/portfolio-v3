import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { experience as tabs } from '@/data/data';

const Previously = () => {
  return (
    <section className='max-w-4xl flex flex-col p-6'>
      {/* Header */}
      <div>
        <h2>Previously</h2>
      </div>

      {/* Content */}
      <div>

        <Tabs
          orientation="vertical"
          defaultValue={tabs[0].value}
          className="flex sm:flex-row items-start justify-center "
        >

          <TabsList className="flex sm:flex-col flex-wrap justify-evenly sm:items-end h-auto sm:basis-1/4">
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value} className="">
                {tab.name}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="flex items-center justify-center font-medium text-muted-foreground sm:basis-3/4">
            {tabs.map((tab) => (
              <TabsContent
                key={tab.value}
                value={tab.value}
                className="">
                <h4>{tab.time}</h4>
                <h3>Frontend Developer at <a href={tab.link}>{tab.name}</a></h3>
                <ul>
                  {tab.content.map((item, i) => (
                    <li key={i} className="">
                      {item}
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </div>

        </Tabs>

      </div>
    </section>
  )
}

export default Previously
