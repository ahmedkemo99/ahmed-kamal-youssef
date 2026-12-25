import ScrollProgressBar from './components/ScrollProgressBar';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import GraphicDesign from './components/GraphicDesign';
import Services from './components/Services';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StatusBar from './components/StatusBar';

export default function App() {
  return (
    <div className="portfolio-site">
      <ScrollProgressBar />
      <Navbar />

      <main className="portfolio-main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <GraphicDesign />
        <Services />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <StatusBar />
    </div>
  );
}
