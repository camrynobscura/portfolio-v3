import Image from "next/image";
import Hero from "@/components/Hero";
import Previously from "@/components/Previously";
import Projects from "@/components/Projects";
import Elsewhere from "@/components/Elsewhere";

export default function Home() {
  return (
    <>
     <Hero />
     <Previously />
     <Projects />
     <Elsewhere />
    </>
  );
}
