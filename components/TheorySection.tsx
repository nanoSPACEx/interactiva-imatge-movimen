import React from 'react';
import { THEORY_CONTENT } from '../constants';
import { TransitionVisualizer } from './TransitionVisualizer';
import { Clock, Scissors, Layers, User, Soup, Box, HeartCrack } from 'lucide-react';
import { GlossaryText, GlossaryTerm } from './Glossary';

export const TheorySection: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="border-b border-gray-200 pb-6">
        <span className="text-cinema-accent font-bold tracking-wider text-sm uppercase">Document 1: Apunts</span>
        <h1 className="text-3xl font-bold text-cinema-900 mt-2">
          <GlossaryText text={THEORY_CONTENT.narrative.title} />
        </h1>
        <div className="text-gray-600 mt-2 text-lg">
          <GlossaryText text={THEORY_CONTENT.narrative.intro} />
        </div>
      </header>

      {/* Narrative Section */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 bg-gray-50 border-b border-gray-200 flex items-center gap-3">
          <Clock className="w-6 h-6 text-cinema-accent" />
          <h2 className="text-xl font-bold text-gray-800">{THEORY_CONTENT.narrative.time.title}</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {THEORY_CONTENT.narrative.time.concepts.map((item, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <h3 className="font-bold text-cinema-800 mb-2">
                <GlossaryTerm term={item.term.split(' ')[0]}>{item.term}</GlossaryTerm>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.def}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Continuity Section */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 bg-gray-50 border-b border-gray-200 flex items-center gap-3">
          <Layers className="w-6 h-6 text-cinema-accent" />
          <h2 className="text-xl font-bold text-gray-800">{THEORY_CONTENT.narrative.continuity.title}</h2>
        </div>
        <div className="p-6">
          <div className="mb-4 text-gray-700">
            <GlossaryText text={THEORY_CONTENT.narrative.continuity.intro} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {THEORY_CONTENT.narrative.continuity.concepts.map((item, idx) => (
               <div key={idx} className="bg-gray-50 p-4 rounded border-l-4 border-cinema-gold">
                 <h4 className="font-bold">
                   <GlossaryText text={item.term} />
                 </h4>
                 <p className="text-sm text-gray-600 mt-1">{item.def}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Montage Section */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
         <div className="p-6 bg-gray-50 border-b border-gray-200 flex items-center gap-3">
          <Scissors className="w-6 h-6 text-cinema-accent" />
          <h2 className="text-xl font-bold text-gray-800">{THEORY_CONTENT.montage.title}</h2>
        </div>
        <div className="p-6 space-y-6">
          <p className="text-gray-700 italic border-l-4 border-gray-300 pl-4 py-2 bg-gray-50">
            <GlossaryText text={THEORY_CONTENT.montage.intro} />
            <br/>
            <span className="text-xs font-semibold not-italic text-gray-500 mt-1 block">Exemple Kuleshov: Cara + Sopa = Fam.</span>
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cinema-accent"></span>
                Segons la Narrativa
              </h3>
              <ul className="space-y-3">
                {THEORY_CONTENT.montage.typesNarrative.map((t, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-bold block text-gray-800">{t.name}</span>
                    <span className="text-gray-600">{t.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-cinema-accent"></span>
                 Segons la Intenció
              </h3>
              <ul className="space-y-3">
                {THEORY_CONTENT.montage.typesIntent.map((t, i) => (
                  <li key={i} className="text-sm">
                    <span className="font-bold block text-gray-800">{t.name}</span>
                    <span className="text-gray-600">{t.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-8 border-t border-gray-200 pt-6">
             <h3 className="font-bold text-xl mb-4 text-center">2.3. Les Transicions</h3>
             <TransitionVisualizer />
          </div>

          <div className="mt-8 border-t border-gray-200 pt-6">
             <h3 className="font-bold text-xl mb-6 text-center text-cinema-900">Exemple Visual: L'Efecte Kuleshov</h3>
             <div className="flex flex-col xl:flex-row gap-8 justify-center items-center">
               
               {/* Scenario 1: Hunger */}
               <div className="bg-gray-100 p-4 rounded-lg shadow-inner">
                 <div className="flex items-center gap-1 bg-black p-2 rounded overflow-hidden shadow-lg">
                    {/* Frame 1: Face */}
                    <div className="w-24 h-24 bg-gray-200 flex flex-col items-center justify-center border-y-4 border-dashed border-gray-800 relative">
                       <User size={40} className="text-gray-700" />
                       <span className="text-[10px] absolute bottom-1 text-gray-500 font-mono">NEUTRE</span>
                    </div>
                    {/* Frame 2: Soup */}
                    <div className="w-24 h-24 bg-gray-200 flex flex-col items-center justify-center border-y-4 border-dashed border-gray-800 relative">
                       <Soup size={40} className="text-orange-600" />
                       <span className="text-[10px] absolute bottom-1 text-gray-500 font-mono">SOPA</span>
                    </div>
                 </div>
                 <div className="text-center mt-2 font-bold text-gray-700">
                    Significat: <span className="text-cinema-accent">GANA</span>
                 </div>
               </div>
               
               {/* Scenario 2: Grief */}
               <div className="bg-gray-100 p-4 rounded-lg shadow-inner">
                 <div className="flex items-center gap-1 bg-black p-2 rounded overflow-hidden shadow-lg">
                    {/* Frame 1: Face */}
                    <div className="w-24 h-24 bg-gray-200 flex flex-col items-center justify-center border-y-4 border-dashed border-gray-800 relative">
                       <User size={40} className="text-gray-700" />
                       <span className="text-[10px] absolute bottom-1 text-gray-500 font-mono">NEUTRE</span>
                    </div>
                    {/* Frame 2: Coffin */}
                    <div className="w-24 h-24 bg-gray-200 flex flex-col items-center justify-center border-y-4 border-dashed border-gray-800 relative">
                       <Box size={40} className="text-gray-900" />
                       <span className="text-[10px] absolute bottom-1 text-gray-500 font-mono">TAÜT</span>
                    </div>
                 </div>
                 <div className="text-center mt-2 font-bold text-gray-700">
                    Significat: <span className="text-blue-600">TRISTESA</span>
                 </div>
               </div>

             </div>
             <p className="text-center text-gray-500 text-sm italic mt-4 max-w-2xl mx-auto">
               La mateixa expressió facial canvia completament de significat depenent de la imatge amb la qual es juxtaposa.
             </p>
          </div>
        </div>
      </section>
    </div>
  );
};