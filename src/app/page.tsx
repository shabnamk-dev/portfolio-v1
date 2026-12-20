import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Games from "@/components/Games";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Header />
      <main className="wrap" id="top">
        <Hero />
        <Work />
        <Games />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
