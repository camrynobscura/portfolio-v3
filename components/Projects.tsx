import React from 'react'

interface projectItems {
  name: string;
  description: string;
  demo?: string;
}

const projectItems = [
  {
    name: 'Codelingo',
    description: 'Collaborated with 4-person team to build an app (React, Reduct, Google Firebase) that uses quiz games to teach users Javascript',
    demo: null,
    article: 'link',
    source: 'link',
    technologies: ['React', 'Postgres', 'CSS/Sass'],
    img: 'link'
  },
]

const Projects = () => {
  return (
    <section className='max-w-4xl flex flex-col p-6'>
      {/* Header */}
      <div className='relative flex py-5 items-center'>
        <h2 className='pr-4'>Projects</h2>
        <div className="flex-grow border-t border-2 border-foreground"></div>
      </div>

          {projectItems.map(({ name, description, demo, article, source, technologies, img}, id) => (
            <div key={id}>
              <div>
                {<h3>{name && name}</h3>}
                <p>{description}</p>
                {demo && <p>{demo}</p>}
              </div>
              <div></div>
            </div>
          ))}


    </section>
  )
}

export default Projects

