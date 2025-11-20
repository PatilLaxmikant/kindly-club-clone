import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StoryCard from "@/components/StoryCard";
import StatsSection from "@/components/StatsSection";
import ImpactGrid from "@/components/ImpactGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />

      {/* Stories Section */}
      <section id="causes" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Latest Causes</h2>
            <p className="mt-2 text-lg leading-8 text-gray-600">
              Discover our newest causes and be among the first to support these important initiatives.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            <StoryCard
              title="Transform the school and donate benches"
              description="Change the life of hundreds of kids from the slums of Ulhasnagar by transforming their school. Jagruti Vidyalaya stands as a beacon of hope."
              raised="₹0"
              goal="₹10,00,000"
              ctaLink="#"
            />
            <StoryCard
              title="Meet Pranay : From Broken Shoes to Bright Tomorrows"
              description="Pranay is just 13 years old, but he carries the weight of a life far beyond his years. Help him build the life he's fighting so hard for."
              ctaText="Read Story"
              ctaLink="#"
            />
            <StoryCard
              title="Ranveer : a boy who plays his heart out!"
              description="Ranveer is one of those rare kids overflowing with talent and grounded in humility. Help us make his dream come true."
              ctaText="Support Ranveer"
              ctaLink="#"
            />
          </div>
        </div>
      </section>

      <StatsSection />
      <ImpactGrid />
      <Footer />
    </main>
  );
}
