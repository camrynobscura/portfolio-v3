import React from "react";
import SeparatorHeader from "./SeparatorHeader";

const Elsewhere = () => {
  return (
    <section className="flex w-full max-w-4xl flex-col p-6">
      <SeparatorHeader title={"Contact & Links"} />

      <div className="mb-6 flex flex-wrap justify-start sm:justify-center [&_p]:basis-1/2 [&_p]:pb-2 sm:[&_p]:basis-auto sm:[&_p]:pr-8">
        <p className="">
          <a className="group hover-underline-outer" href={"#"}>
            <span className="hover-underline-inner">Email</span> ↗
          </a>
        </p>

        <p>
          <a className="group hover-underline-outer" href={"#"}>
            <span className="hover-underline-inner">Resume</span> ↗
          </a>
        </p>

        <p>
          <a className="group hover-underline-outer" href={"#"}>
            <span className="hover-underline-inner">LinkedIn</span> ↗
          </a>
        </p>

        <p>
          <a className="group hover-underline-outer" href={"#"}>
            <span className="hover-underline-inner">Github</span> ↗
          </a>
        </p>
      </div>

      <div className="flex justify-center">
        <p className="text-foreground/60">
          Made with &lt;3 (and Figma, Next.js, and Vercel) in Brooklyn.
        </p>
      </div>
    </section>
  );
};

export default Elsewhere;

//  <section className='max-w-4xl flex flex-row w-full space-x-1 my-4'>
