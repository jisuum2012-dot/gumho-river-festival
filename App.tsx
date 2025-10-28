
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Program from './components/Program';
import Lineup from './components/Lineup';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <Program />
        <Lineup />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </div>
  );
};

export default App;
