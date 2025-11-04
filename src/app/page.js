// app/page.js
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates'; // FIXED
import Footer from './components/Footer';

// This component is a Server Component by default, which is great for SEO and performance
export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* 1. Navigation Bar */}
      <Navbar />
      
      <main>
        {/* 2. Profile Picture & Intro */}
        <Hero />
        
        {/* 3. Education */}
        <Education />
        
        {/* 4. Skills */}
        <Skills />
        
        {/* 5. Projects (Cards) */}
        <Projects />
        
        {/* 6. Certificates (Cards) */}
        <Certificates />
        
      </main>
      
      {/* 7. Footer */}
      <Footer />
      
    </div>
  );
}