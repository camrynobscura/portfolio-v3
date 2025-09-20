import React from 'react'
import Image from 'next/image';

interface projectItems {
  name: string;
  description: string;
  demo?: string;
}

const projectItems = [
  {
    name: 'Codelingo',
    description: 'Collaborated with 4-person team to build an app (React, Reduct, Google Firebase) that uses quiz games to teach users Javascript.',
    demo: 'link',
    article: 'link',
    source: 'link',
    technologies: ['React', 'Postgres', 'CSS/Sass', 'Nextjs', 'Figma'],
    img: '/project01.jpeg'
  },
  {
    name: 'Codelingo',
    description: 'Collaborated with 4-person team to build an app (React, Reduct, Google Firebase) that uses quiz games to teach users Javascript.',
    demo: 'link',
    article: 'link',
    source: 'link',
    technologies: ['Express', 'Firebase', 'React', 'Postgres'],
    img: '/project01.jpeg'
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

      {projectItems.map(({ name, description, demo, article, source, technologies, img }, id) => (
        <div key={id} className='mb-6 sm:flex'>

            {/* Image Section */}
            <div className='rounded-t-2xl sm:rounded-2xl  overflow-hidden sm:mr-[-80] sm:mt-12 sm:basis-2/3'>
              <Image
                alt='Codelingo'
                src={img}
                width={0}
                height={0}
                sizes="100dvw"
                style={{ width: '100%', height: 'auto', objectFit: 'cover' }}>
                {/* style={{ width: 'auto', height: '100%', objectFit: 'cover' }}> */}

              </Image>
            </div>

            {/* Text Section */}
            <div className='bg-foreground/6 sm:bg-foreground/10 p-6 sm:p-10 rounded-b-2xl sm:rounded-2xl backdrop-blur-sm sm:basis-2/3'>

              <div className='mb-4'>
                <h3 className='mb-4'>{name}</h3>
                <p>{description}</p>
              </div>

{/* [&_p]:min-w-[50%] */}

              <div className='flex [&_p]:mb-2 [&_p]:mr-4 flex-wrap mb-6'>
                {article && <p><a className='group hover-underline-outer' href={article}><span className='hover-underline-inner'>Article</span>  ↗</a></p>}

                {source && <p><a className='group hover-underline-outer' href={source}><span className='hover-underline-inner'>Source</span>  ↗</a></p>}
                {demo && <p><a className='group hover-underline-outer' href={demo}><span className='hover-underline-inner'>Demo</span>  ↗</a></p>}
              </div>

                {technologies && <ul className='flex flex-wrap'>
                {technologies.map((item: string, i: number) => (
                  <li key={i} className="technology-pill">
                    {item}
                  </li>
                ))}
              </ul>}

            </div>

        </div>
      ))}


    </section>
  )
}

export default Projects

