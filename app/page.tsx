import Hero from "./components/Hero";
import { Outfit } from "next/font/google";
import Link from "next/link";
import Navbar from "./components/Navbar";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "600", "700"] });

export default function HomePage() {
  return (
    <main className={`${outfit.className} bg-[#F9F9F8] min-h-screen flex flex-col`}>
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      
        <Hero />
    

      {/* Additional Sections Placeholder */}
      <section id="about" className="py-20 px-6 md:px-16 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About Rohi Global Ministry</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
           Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi, vitae sapiente! Esse odio id eum 
           nisi sed dignissimos nobis sit ullam doloribus. Ea velit sed et vitae neque ad accusamus.
          </p>
        </div>
      </section>

    
    </main>
  );
}