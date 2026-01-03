import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import Research from './components/Research';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <div className="App bg-black min-h-screen">
      <Navigation />
      <Hero />
      <Skills />
      <Education />
      <Projects />
      <Research />
      <Contact />
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;
