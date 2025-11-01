
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import ChatPage from './components/ChatPage';

type Page = 'landing' | 'chat';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const navigateToChat = () => {
    setCurrentPage('chat');
  };

  const navigateToLanding = () => {
    setCurrentPage('landing');
  };

  return (
    <div className="bg-yellow-50 min-h-screen">
      {currentPage === 'landing' && <LandingPage onNavigate={navigateToChat} />}
      {currentPage === 'chat' && <ChatPage onBack={navigateToLanding} />}
    </div>
  );
};

export default App;
