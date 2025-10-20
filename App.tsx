import React, { useState } from 'react';
import { Page } from './types';
import Dashboard from './components/Dashboard';
import MoodJournalPage from './components/MoodJournalPage';
import FoodLogPage from './components/FoodLogPage';
import AiAnalysisPage from './components/AiAnalysisPage';
import AuthPage from './components/AuthPage';
import { DocumentTextIcon, HomeIcon, PlusCircleIcon, SparklesIcon, LogoutIcon } from './components/icons';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);

  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={() => setIsAuthenticated(true)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <Dashboard setPage={setCurrentPage} />;
      case Page.MoodJournal:
        return <MoodJournalPage setPage={setCurrentPage} />;
      case Page.FoodLog:
        return <FoodLogPage setPage={setCurrentPage} />;
      case Page.AiAnalysis:
        return <AiAnalysisPage setPage={setCurrentPage} />;
      default:
        return <Dashboard setPage={setCurrentPage} />;
    }
  };

  const NavItem: React.FC<{
    page: Page;
    label: string;
    icon: React.ReactNode;
  }> = ({ page, label, icon }) => (
    <button
      onClick={() => setCurrentPage(page)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-all duration-300 transform hover:-translate-y-1 ${
        currentPage === page
          ? 'text-indigo-500'
          : 'text-gray-500 hover:text-indigo-500'
      }`}
    >
      <div className={`p-2 rounded-full transition-colors duration-300 ${currentPage === page ? 'bg-indigo-100 dark:bg-gray-700' : ''}`}>
        {icon}
      </div>
      <span className="text-xs mt-1">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-200 font-sans">
      <div className="container mx-auto max-w-lg p-4 pb-24">
        <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">MoodBite</h1>
            <div className="flex items-center space-x-4">
              <img src="https://picsum.photos/40/40" alt="User Avatar" className="rounded-full transition-transform duration-300 hover:scale-110 cursor-pointer" />
              <button onClick={() => setIsAuthenticated(false)} className="text-gray-500 hover:text-indigo-500 transition-colors duration-300" title="Logout">
                <LogoutIcon />
              </button>
            </div>
        </header>
        <main>{renderPage()}</main>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 max-w-lg mx-auto rounded-t-2xl shadow-lg">
        <nav className="flex justify-around items-center h-16">
          <NavItem page={Page.Dashboard} label="Home" icon={<HomeIcon />} />
          <NavItem page={Page.MoodJournal} label="Journal" icon={<DocumentTextIcon />} />
          <NavItem page={Page.FoodLog} label="Log Food" icon={<PlusCircleIcon />} />
          <NavItem page={Page.AiAnalysis} label="AI Analysis" icon={<SparklesIcon />} />
        </nav>
      </footer>
    </div>
  );
};

export default App;