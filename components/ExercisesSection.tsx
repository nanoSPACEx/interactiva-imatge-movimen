import React, { useState } from 'react';
import { EXERCISES_DATA } from '../constants';
import { CheckCircle, XCircle, ChevronRight, PenTool, Layout } from 'lucide-react';

export const ExercisesSection: React.FC = () => {
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  // Script Header Exercise State
  const [scriptHeader, setScriptHeader] = useState({ intExt: '', location: '', time: '' });
  const [scriptFeedback, setScriptFeedback] = useState<string | null>(null);

  // Storyboard Exercise State
  const [sbHotspot, setSbHotspot] = useState<string | null>(null);

  const handleQuizSelect = (option: string) => {
    if (showFeedback) return;
    setSelectedOption(option);
    setShowFeedback(true);
    if (option === EXERCISES_DATA[currentQuiz].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const nextQuiz = () => {
    if (currentQuiz < EXERCISES_DATA.length - 1) {
      setCurrentQuiz(p => p + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    }
  };

  const checkScript = () => {
    const isIntExt = scriptHeader.intExt.toUpperCase().includes('INT') || scriptHeader.intExt.toUpperCase().includes('EXT');
    const hasLoc = scriptHeader.location.length > 2;
    const hasTime = scriptHeader.time.length > 2;

    if (isIntExt && hasLoc && hasTime) {
      setScriptFeedback("Correcte! Format vàlid: INT. CASA - DIA");
    } else {
      setScriptFeedback("Revisa el format. Recorda: INT/EXT + LLOC + TEMPS");
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="border-b border-gray-200 pb-6">
        <span className="text-cinema-accent font-bold tracking-wider text-sm uppercase">Autoavaluació</span>
        <h1 className="text-3xl font-bold text-cinema-900 mt-2">Exercicis Interactius</h1>
        <p className="text-gray-600 mt-2">Posa a prova els teus coneixements sobre narrativa i guió.</p>
      </header>

      {/* QUIZ SECTION */}
      <section className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <div className="p-4 bg-cinema-900 text-white flex justify-between items-center">
          <h2 className="font-bold flex items-center gap-2">
            <CheckCircle size={20} className="text-cinema-gold"/> 
            Test Ràpid
          </h2>
          <span className="text-sm bg-cinema-800 px-3 py-1 rounded-full">Pregunta {currentQuiz + 1}/{EXERCISES_DATA.length}</span>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-800">{EXERCISES_DATA[currentQuiz].question}</h3>
          
          <div className="grid gap-3">
            {EXERCISES_DATA[currentQuiz].options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isCorrect = option === EXERCISES_DATA[currentQuiz].correctAnswer;
              
              let btnClass = "p-4 rounded-lg border-2 text-left transition-all font-medium ";
              
              if (showFeedback) {
                if (isCorrect) btnClass += "bg-green-50 border-green-500 text-green-700";
                else if (isSelected && !isCorrect) btnClass += "bg-red-50 border-red-500 text-red-700 opacity-75";
                else btnClass += "bg-gray-50 border-gray-100 text-gray-400";
              } else {
                btnClass += "bg-white border-gray-200 hover:border-cinema-accent hover:bg-red-50 text-gray-700";
              }

              return (
                <button 
                  key={idx}
                  onClick={() => handleQuizSelect(option)}
                  disabled={showFeedback}
                  className={btnClass}
                >
                  <div className="flex justify-between items-center">
                    {option}
                    {showFeedback && isCorrect && <CheckCircle size={20} className="text-green-500"/>}
                    {showFeedback && isSelected && !isCorrect && <XCircle size={20} className="text-red-500"/>}
                  </div>
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border-l-4 border-cinema-gold animate-fadeIn">
              <p className="text-gray-800 font-medium mb-3">{EXERCISES_DATA[currentQuiz].feedback}</p>
              {currentQuiz < EXERCISES_DATA.length - 1 ? (
                <button onClick={nextQuiz} className="bg-cinema-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-cinema-800 flex items-center gap-2">
                  Següent Pregunta <ChevronRight size={16}/>
                </button>
              ) : (
                <div className="text-green-600 font-bold">Has completat el test! Puntuació: {score}/{EXERCISES_DATA.length}</div>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* SCRIPT HEADER EXERCISE */}
        <section className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
           <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-2">
             <PenTool className="text-cinema-accent" />
             <h3 className="font-bold text-lg text-cinema-900">Pràctica d'Encapçalament</h3>
           </div>
           <p className="text-sm text-gray-600 mb-4">Completa els camps per crear un encapçalament d'escena correcte (Ex: INT. CASA - DIA).</p>
           
           <div className="space-y-3 font-mono">
             <div className="flex gap-2">
               <input 
                 type="text" 
                 placeholder="INT./EXT." 
                 className="w-1/3 p-2 border border-gray-300 rounded focus:border-cinema-accent focus:outline-none uppercase"
                 value={scriptHeader.intExt}
                 onChange={e => setScriptHeader({...scriptHeader, intExt: e.target.value})}
               />
               <input 
                 type="text" 
                 placeholder="LLOC (Ex: AULA)" 
                 className="flex-1 p-2 border border-gray-300 rounded focus:border-cinema-accent focus:outline-none uppercase"
                 value={scriptHeader.location}
                 onChange={e => setScriptHeader({...scriptHeader, location: e.target.value})}
               />
               <span className="self-center">-</span>
               <input 
                 type="text" 
                 placeholder="TEMPS (Ex: NIT)" 
                 className="w-1/4 p-2 border border-gray-300 rounded focus:border-cinema-accent focus:outline-none uppercase"
                 value={scriptHeader.time}
                 onChange={e => setScriptHeader({...scriptHeader, time: e.target.value})}
               />
             </div>
             
             <div className="bg-gray-900 text-white p-3 rounded font-mono text-sm">
                {scriptHeader.intExt || '...'} {scriptHeader.location || '...'} - {scriptHeader.time || '...'}
             </div>

             <button onClick={checkScript} className="w-full py-2 bg-gray-200 hover:bg-gray-300 rounded font-bold text-gray-800 text-sm">
               Validar Format
             </button>
             
             {scriptFeedback && (
               <p className={`text-xs font-bold ${scriptFeedback.includes('Correcte') ? 'text-green-600' : 'text-red-500'}`}>
                 {scriptFeedback}
               </p>
             )}
           </div>
        </section>

        {/* STORYBOARD EXERCISE */}
        <section className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
           <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-2">
             <Layout className="text-cinema-accent" />
             <h3 className="font-bold text-lg text-cinema-900">Identifica a l'Storyboard</h3>
           </div>
           <p className="text-sm text-gray-600 mb-4">Fes clic sobre els elements per identificar-los.</p>
           
           <div className="relative border-4 border-gray-800 h-48 bg-white flex items-center justify-center overflow-hidden group">
              {/* Character */}
              <div 
                onClick={() => setSbHotspot("Personatge: Subjecte principal de l'acció.")}
                className="absolute w-12 h-24 bg-gray-400 rounded-full cursor-pointer hover:bg-cinema-accent hover:opacity-50 transition-colors z-10"
                style={{ left: '40%', top: '30%'}}
              ></div>

              {/* Movement Arrow */}
              <div 
                 onClick={() => setSbHotspot("Fletxa de Moviment: Indica cap a on es mou el personatge.")}
                 className="absolute cursor-pointer hover:text-cinema-accent z-10"
                 style={{ left: '55%', top: '40%'}}
              >
                <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 10H50M50 10L40 0M50 10L40 20" stroke="currentColor" strokeWidth="4"/>
                </svg>
              </div>

              {/* Camera Frame */}
               <div 
                onClick={() => setSbHotspot("Enquadrament: Límits de la imatge.")}
                className="absolute inset-0 border-[10px] border-transparent hover:border-cinema-gold/30 cursor-pointer pointer-events-none"
               ></div>
           </div>

           <div className="mt-4 h-12 flex items-center justify-center bg-gray-100 rounded text-sm text-center px-4 font-medium text-cinema-900">
              {sbHotspot || "Fes clic a un element (ninot, fletxa...)"}
           </div>
        </section>

      </div>
    </div>
  );
};