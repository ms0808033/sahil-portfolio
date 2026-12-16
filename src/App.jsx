import React from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';

const App = () => {
  return (
    <div className="bg-[#050907] text-[#edf5f0] min-h-screen relative">
      {/* Subtle film grain */}
      <div className="noise-layer" />

      {/* Precision top bar + section scroll rail */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Page Content */}
      <Home />
    </div>
  );
};

export default App;
