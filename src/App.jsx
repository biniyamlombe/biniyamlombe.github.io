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

/**
 * Page shell: floating glass navbar + centered editorial-tech flow.
 */
function App() {
  return (
    <div className="site" id="top">
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />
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
    </div>
  );
}

export default App;
