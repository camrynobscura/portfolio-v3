import React from 'react'
import Image from 'next/image'

export const Intro = () => {
  return (
    <section className='max-w-2xl h-screen flex flex-col sm:flex-row justify-center border-2 border-amber-600'>
      <div>
        <Image src="/placeholder-image.jpg"
        width={200}
        height={200}
        alt="Photo of Camryn Pearson"
        ></Image>
      </div>
      <div>
        <div>
          <h1>Hi, I&apos;m Camryn</h1>
          <p>
            Hi! I&apos;m a software engineer passionate about creating engaging experiences, fostering social connection, and provoking conversations through my work.
          </p>
          <p>
            I&apos;m a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I&apos;m focused on building accessible, human-centered products at Upstatement. I just like making websites. I live in Brooklyn.
          </p>
        </div>

        <div>
          <p>Currently: Open to Opportunities</p>
          <p>Based In: Brooklyn, NY</p>
        </div>

        <div>
          <a href="">Email ↗</a>
          <a href="">Resume ↗</a>
        </div>
      </div>
    </section>
  )
}
