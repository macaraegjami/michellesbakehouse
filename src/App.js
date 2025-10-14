import React, { useState } from 'react';
import Header from './components/header.js'
import HomePage from './components/homepage.js'
import OurStoryPage from './components/ourstorypage.js'
import CakesAndSuppliesPage from './components/cakesandsuppliespage.js'
import TutorialsPage from './components/tutorialspage.js'
import ContactPage from './components/contactpage.js'
import Footer from './components/footer.js'

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'our-story':
        return <OurStoryPage />;
      case 'services':
        return <HomePage />; // Services is part of home page
      case 'cakes':
        return <CakesAndSuppliesPage />; // Cakes and supplies page
      case 'tutorials':
        return <TutorialsPage />; // New tutorials page
      case 'contact':
        return <ContactPage />; // New contact page
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="App">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;
