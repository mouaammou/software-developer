import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import RecentWork from "@/components/RecentWork";
import Curriculum from "@/components/Curriculum";
import HolyGraph from "@/components/HolyGraph";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <RecentWork />
        <Curriculum />
        <HolyGraph />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
