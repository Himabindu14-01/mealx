import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Donate from './pages/Donate';
import FindFood from './pages/FindFood';
import Handover from './pages/Handover';
import Admin from './pages/Admin';
import Impact from './pages/Impact';
import Login from './pages/Login';
import Verification from './pages/Verification';
import Contact from './pages/Contact';
import About from './pages/About';
import Profile from './pages/Profile';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home setPage={setCurrentPage} />;
      case 'about': return <About setPage={setCurrentPage} />;
      case 'donate': return <Donate setPage={setCurrentPage} />;
      case 'find-food': return <FindFood setPage={setCurrentPage} />;
      case 'handover': return <Handover />;
      case 'admin': return <Admin />;
      case 'impact': return <Impact />;
      case 'login': return <Login setPage={setCurrentPage} />;
      case 'contact': return <Contact />;
      case 'verification': return <Verification setPage={setCurrentPage} />;
      case 'profile': return <Profile setPage={setCurrentPage} />;
      default: return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <Layout setPage={setCurrentPage} currentPage={currentPage}>
      {renderPage()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;