import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Inventory from "@/components/Inventory";
import Chassis from "@/components/Chassis";
import Process from "@/components/Process";
import Details from "@/components/Details";
import Commission from "@/components/Commission";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Stats />
      <Inventory />
      <Chassis />
      <Process />
      <Details />
      <Commission />
      <Footer />
    </main>
  );
}
