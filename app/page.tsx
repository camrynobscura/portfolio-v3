import Hero from "@/components/Hero";
import Previously from "@/components/Previously";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* <Nav /> */}
      <main className="flex w-full flex-col items-center">
        <Hero />
        <Previously />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
