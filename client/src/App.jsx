import { useState } from 'react';
import HomePage from './pages/HomePage';
import WorkspacePage from './pages/WorkspacePage';

export default function App() {
  const [activeView, setActiveView] = useState('home');

  const navigateTo = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activeView === 'workspace') {
    return <WorkspacePage onNavigateHome={() => navigateTo('home')} />;
  }

  return <HomePage onGetStarted={() => navigateTo('workspace')} />;
}
