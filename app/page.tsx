import Hero from "@/components/Hero";
import Previously from "@/components/Previously";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <main className="flex w-full flex-col items-center">
        <Hero />
        <Projects />
        <Previously />
      </main>
      <Footer />
    </div>
  );
}
