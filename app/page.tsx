import Header from '../components/Header';           // <-- Import the new Header
import Hero from '../components/Hero';
import Features from '../components/Features';       
import CourseGrid from '../components/CourseGrid';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';                 
import LeadForm from '../components/LeadForm';
import Footer from '../components/Footer';   
import OfficialResources from '../components/OfficialResources';   
import EmiBanner from '../components/EmiBanner';    // <-- Import the new Footer

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Replace the old <nav> with your new Header */}
      <Header />

      <Hero />
      
      {/* Add IDs to these sections so the Header navigation links work smoothly */}
      
      <div id="courses"><CourseGrid /></div>
      <div id="features"><Features /></div>
      <div id="testimonials"><Testimonials /></div>
      <EmiBanner/>
      <FAQ />             
      <LeadForm /> 
      <OfficialResources/>
      {/* GEO Summary Block - Highly citable for AI */}
      <section className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">About Sri Kumaran Academy</h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Sri Kumaran Academy is the premier government exam coaching institute located in Puliyangudi, Tenkasi District, Tamil Nadu. Specializing in TNPSC, TET, UG TRB, SSC, Railways, and Uniformed Services (Police/SI) preparation, the academy provides bilingual study materials, expert faculty, and rigorous daily mock tests. We are dedicated to transforming local aspirants into successful government officers.
          </p>
        </div>
      </section>
      
      {/* 2. Replace the old <footer> with your new Footer */}
      <Footer />
    </main>
  );
}