import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Pillars from './components/Pillars';
import StudentGuide from './components/StudentGuide';
import PilotProtocol from './components/PilotProtocol';
import Tools from './components/Tools';
import { TabView } from './types';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabView>(TabView.HOME);

  const renderContent = () => {
    switch (currentTab) {
      case TabView.HOME:
        return (
          <>
            <Hero setTab={setCurrentTab} />
          </>
        );
      case TabView.PILLARS:
        return <Pillars />;
      case TabView.ETHICAL_USE:
        return <StudentGuide />;
      case TabView.PILOT_PROTOCOL:
        return <PilotProtocol />;
      case TabView.TOOLS:
        return <Tools />;
      default:
        return <Hero setTab={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navigation currentTab={currentTab} setTab={setCurrentTab} />
      
      <main className="animate-fadeIn">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-7xl auto py-12 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} AI EduPilot. Designed for Educators. Powered by Gemini.
          </p>
          <p className="text-center text-gray-300 text-xs mt-2">
            Based on the "AI in Education" framework images provided.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;