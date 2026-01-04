import React, { useState } from 'react';
import { TheorySection } from './components/TheorySection';
import { PracticeSection } from './components/PracticeSection';
import { ExercisesSection } from './components/ExercisesSection';
import { AiTutor } from './components/AiTutor';
import { Tab } from './types';
import { BookOpen, PenTool, Bot, Award } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('theory');
  const [showAi, setShowAi] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Navbar */}
      <nav className="bg-cinema-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cinema-accent rounded flex items-center justify-center font-bold font-mono">U3</div>
              <span className="font-bold text-lg tracking-tight">Cultura Audiovisual</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <button 
                onClick={() => setActiveTab('theory')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'theory' ? 'bg-cinema-800 text-white' : 'text-gray-300 hover:bg-cinema-700 hover:text-white'}`}
              >
                <BookOpen size={16} />
                Apunts
              </button>
              <button 
                onClick={() => setActiveTab('practice')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'practice' ? 'bg-cinema-800 text-white' : 'text-gray-300 hover:bg-cinema-700 hover:text-white'}`}
              >
                <PenTool size={16} />
                Guia Pràctica
              </button>
              <button 
                onClick={() => setActiveTab('exercises')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'exercises' ? 'bg-cinema-800 text-white' : 'text-gray-300 hover:bg-cinema-700 hover:text-white'}`}
              >
                <Award size={16} />
                Exercicis
              </button>
            </div>
            
            <div>
               <button 
                 onClick={() => setShowAi(!showAi)}
                 className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all ${showAi ? 'bg-cinema-gold text-cinema-900' : 'bg-cinema-accent text-white hover:bg-red-600'}`}
               >
                 <Bot size={16} />
                 {showAi ? 'Tancar AI' : 'Assistent'}
               </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu (tabs) */}
        <div className="md:hidden flex bg-cinema-800">
             <button 
                onClick={() => setActiveTab('theory')}
                className={`flex-1 py-3 text-center text-sm font-medium ${activeTab === 'theory' ? 'bg-cinema-700 text-white border-b-2 border-cinema-gold' : 'text-gray-400'}`}
              >
                Apunts
              </button>
              <button 
                onClick={() => setActiveTab('practice')}
                className={`flex-1 py-3 text-center text-sm font-medium ${activeTab === 'practice' ? 'bg-cinema-700 text-white border-b-2 border-cinema-gold' : 'text-gray-400'}`}
              >
                Pràctica
              </button>
              <button 
                onClick={() => setActiveTab('exercises')}
                className={`flex-1 py-3 text-center text-sm font-medium ${activeTab === 'exercises' ? 'bg-cinema-700 text-white border-b-2 border-cinema-gold' : 'text-gray-400'}`}
              >
                Exercicis
              </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8 relative">
        
        {/* Left Content Column */}
        <div className="flex-1 min-w-0">
          {activeTab === 'theory' && <TheorySection />}
          {activeTab === 'practice' && <PracticeSection />}
          {activeTab === 'exercises' && <ExercisesSection />}
        </div>

        {/* Right Sidebar (AI) - Desktop: Sticky / Mobile: Fixed Modal style if visible */}
        <aside className={`
            lg:w-96 flex-shrink-0 transition-all duration-300 ease-in-out
            ${showAi ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 lg:hidden'}
            fixed inset-y-0 right-0 z-40 w-full lg:static lg:block lg:opacity-100 lg:translate-x-0
            ${!showAi && 'lg:hidden'} 
        `}>
           {/* If on mobile, add a close button or backdrop */}
           <div className="h-full pt-20 px-4 lg:pt-0 lg:px-0 bg-gray-50/90 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none">
              <AiTutor />
              <button 
                onClick={() => setShowAi(false)}
                className="lg:hidden absolute top-24 right-6 text-gray-500 bg-white p-2 rounded-full shadow-lg"
              >
                ✕
              </button>
           </div>
        </aside>

      </main>
      
      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2026 Unitat: La Imatge en Moviment - Recurs Educatiu</p>
        </div>
      </footer>
    </div>
  );
};

export default App;