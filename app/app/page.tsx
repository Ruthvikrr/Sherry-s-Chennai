import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ViralHits from "@/components/ViralHits";
import PureVeg from "@/components/PureVeg";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="font-sans antialiased text-brown-ganache bg-cream-vanilla min-h-screen">
      <Navbar />
      <Hero />
      <ViralHits />
      <PureVeg />
      <Location />
      <Footer />
    </main>
  );
}
