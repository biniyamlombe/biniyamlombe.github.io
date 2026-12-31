import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Experience from './components/Experience';
import Research from './components/Research';
import Education from './components/Education';
import Honors from './components/Honors';
import Leadership from './components/Leadership';
import News from './components/News';
import Publications from './components/Publications';
import Teaching from './components/Teaching';
import Service from './components/Service';
import BeyondWork from './components/BeyondWork';
import Footer from './components/Footer';
import CommandMenu from './components/CommandMenu';

/**
 * Page shell: quiet sticky navbar, centered editorial-engineering flow,
 * and keyboard-first ⌘K quick navigation menu.
 */
function App() {
  const [cmdOpen, setCmdOpen] = useState(false);

  const openCmd = useCallback(() => setCmdOpen(true), []);
  const closeCmd = useCallback(() => setCmdOpen(false), []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#content">Skip to content</a>
      <Header onOpenCommand={openCmd} />
      <main className="page" id="content" tabIndex={-1}>
        <Hero />
        <Projects />
        <OpenSource />
        <Experience />
        <Research />
        <Education />
        <Honors />
        <Leadership />
        <News />
        <Publications />
        <Teaching />
        <Service />
        <BeyondWork />
      </main>
      <Footer />
      {cmdOpen && <CommandMenu open={cmdOpen} onClose={closeCmd} />}
    </div>
  );
}

export default App;
