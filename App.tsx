import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { ConfiguratorPage } from './components/ConfiguratorPage';
import { CheckoutPage } from './components/CheckoutPage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { RackConfig, ColumnColor, BeamColor } from './types';

const DEFAULT_CONFIG: RackConfig = {
  levels: 1,
  bays: 1,
  columnColor: ColumnColor.BLUE,
  beamColor: BeamColor.ORANGE,
};

function App() {
  const [config, setConfig] = useState<RackConfig>(DEFAULT_CONFIG);

  const resetToDefault = () => setConfig(DEFAULT_CONFIG);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <Navbar resetToDefault={resetToDefault} />

        {/* Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/configurar" element={<ConfiguratorPage config={config} setConfig={setConfig} />} />
            <Route path="/pagamento" element={<CheckoutPage config={config} />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
