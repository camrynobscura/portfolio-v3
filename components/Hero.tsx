import React from 'react'
import Image from 'next/image'
import { personalLinks } from '@/data/data'


const Hero = () => {

  const { email, github, linkedin, resume } = personalLinks

  return (
    <section className='max-w-4xl min-h-dvh flex flex-col sm:flex-row sm:items-center p-4 sm:p-6'>

      {/* hero image */}
      <div className='sm:basis-1/2 pb-6 sm:pb:0 sm:pr-3'>
        <Image
          src="/placeholder-image.jpg"
          width={0}
          height={0}
          sizes="100dvw"
          style={{ width: '100%', height: 'auto'}}
          // style={{objectFit: "contain"}}
          alt="Photo of Camryn Pearson"
        ></Image>

      </div>

      {/* intro text */}
      <div className='sm:basis-1/2 pl-0 sm:pl-3 *:mb-6 *:last:mb-0'>
        <h1>Hi, I&apos;m Camryn.</h1>

        <div className='*:mb-6 *:last:mb-0'>
          {/* <p>
            Hi! I&apos;m a software engineer passionate about creating engaging experiences, fostering social connection, and provoking conversations through my work.
          </p> */}
          <p>
            I&apos;m a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I&apos;m focused on building accessible, human-centered products at Upstatement. I just like making websites. I live in Brooklyn.
          </p>
          <p>I enjoy working in Javascript/Typescript, React, Next.js, CSS/SCSS/Tailwind, Postgres, and Python. Check out what I&apos;ve made with these technologies below.</p>
        </div>

        <div>
          <p>Currently: Open to Opportunities</p>
          <p>Based In: Brooklyn, NY</p>
        </div>

        <div className='flex [&_p]:mb-2'>
          <div className='basis-1/2'>

            <p><a className='group hover-underline-outer' href={email}><span className='hover-underline-inner'>Contact</span> ↗</a></p>

            <p><a target="_blank" className='group hover-underline-outer' href={resume}><span className='hover-underline-inner'>Resume</span> ↗</a></p>

          </div>
          <div className='basis-1/2'>

            <p><a target="_blank" className='group hover-underline-outer' href={linkedin}><span className='hover-underline-inner'>LinkedIn</span> ↗</a></p>

            <p><a target="_blank" className='group hover-underline-outer' href={github}><span className='hover-underline-inner'>Github</span> ↗</a></p>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
