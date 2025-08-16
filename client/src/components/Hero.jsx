import { assets } from "../assets/assets";

export default function Hero() {

  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage : `url(${assets.home_image1}` }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-white max-w-2xl px-4">
        <h1 className="text-5xl font-bold mb-6">Discover Your Next Adventure</h1> 
        <p className="mb-8 text-lg">Plan, book, and explore the best hiking trails with expert guides.</p>
        <a href="/treks" className="px-6 py-3 bg-secondary rounded-full font-semibold hover:bg-primary transition">Explore Treks</a>
      </div>
    </section>
  );
}
