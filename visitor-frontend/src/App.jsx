import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import Footer from './components/Footer';
import VisitorForm from './components/VisitorForm';
import TodayClients from './components/TodayClients';
import AllClients from './components/AllClients';
import ReferenceData from './components/ReferenceData';
import Revisits from './components/Revisits';
import AboutUs from './components/AboutUs';
import Gallery from './components/Gallery';

// Wrapper component taaki useLocation use kar sakein
const AppContent = () => {
  const location = useLocation();
  
  // Check karo ki user Home page par hai ya nahi
  const isHomePage = location.pathname === '/';

  return (
    <>
      <Navbar />
      
      {/* HeroBanner sirf Home page par dikhega */}
      {isHomePage && <HeroBanner />}

      {/* Main Content Area (Routes) */}
      <div style={{ minHeight: '70vh' }}>
        <Routes>
          <Route path="/" element={<VisitorForm />} />
          <Route path="/today" element={<TodayClients />} />
          <Route path="/all" element={<AllClients />} />
          <Route path="/add-reference" element={<ReferenceData />} />
          <Route path="/revisits" element={<Revisits />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

// Main App component
function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;