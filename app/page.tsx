import Hero from "@/components/Hero";
import Previously from "@/components/Previously";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      {/* <Nav /> */}
      <Hero />
      <Previously />
      <Projects />
      <Footer />
    </div>
  );
}
