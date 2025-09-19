import Image from "next/image";
import Hero from "@/components/Hero";
import Previously from "@/components/Previously";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
     <Hero />
     <Previously />
     <Projects />
    </>
  );
}
