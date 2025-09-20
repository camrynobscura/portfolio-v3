import React from 'react'

const Elsewhere = () => {
  return (
    <section className='max-w-4xl flex flex-col w-full p-6'>

      <div className='relative flex py-5 items-center flex-1'>
        <h2 className='pr-4'>Contact & Elsewhere</h2>
        <div className="flex-grow border-t border-2 border-foreground flex-1"></div>
      </div>

        <div className='flex [&_p]:pb-2 sm:[&_p]:pr-8 flex-wrap mb-2 justify-start [&_p]:basis-1/2 sm:justify-center sm:[&_p]:basis-auto'>

          <p className=''><a className='group hover-underline-outer' href={'#'}><span className='hover-underline-inner'>Email</span>  ↗</a></p>

          <p><a className='group hover-underline-outer' href={'#'}><span className='hover-underline-inner'>Resume</span>  ↗</a></p>

          <p><a className='group hover-underline-outer' href={'#'}><span className='hover-underline-inner'>LinkedIn</span>  ↗</a></p>

          <p><a className='group hover-underline-outer' href={'#'}><span className='hover-underline-inner'>Github</span>  ↗</a></p>

        </div>

        <div className='flex justify-center'>
          <p className='text-foreground/60'>Made with &lt;3 (and Figma, Next.js, and Vercel) in Brooklyn.</p>
        </div>

    </section>
  )
}

export default Elsewhere

//  <section className='max-w-4xl flex flex-row w-full space-x-1 my-4'>

