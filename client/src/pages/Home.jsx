import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import TrekCard from "../components/TrekCard";

const sampleTreks = [
  { id: 1, name: "Everest Base Camp", location: "Nepal", difficulty: "Hard", image: "/trek1.jpg" },
  { id: 2, name: "Valley of Flowers", location: "India", difficulty: "Easy", image: "/trek2.jpg" },
];

export default function Home() {
  return (
    <div>
        <Navbar/>
      <Hero />
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Popular Treks</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {sampleTreks.map(trek => <TrekCard key={trek.id} trek={trek} />)}
        </div>
      </section>
    </div>
  );
}
