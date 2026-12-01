import Motion from "@/components/Motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import ProcessContact from "@/components/ProcessContact";

export default function Home() {
  return (
    <Motion>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <ProcessContact />
      </main>
    </Motion>
  );
}
