import { Routes, Route } from 'react-router';
import { Navigation } from '@/sections/Navigation';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { CVAdmin } from '@/sections/CVAdmin';

function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Routes>
        <Route path="/" element={<HomePage />} />
        {import.meta.env.VITE_STATIC_BUILD !== "true" && (
          <Route path="/cv-admin" element={<CVAdmin />} />
        )}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  );
}

export default App;
