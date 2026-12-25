import ScrollProgressBar from './components/ScrollProgressBar';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Services from './components/Services';
import Certifications from './components/Certifications';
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
        <Services />
        <Certifications />
      </main>

      <Footer />
      <BackToTop />
      <StatusBar />
    </div>
  );
}
