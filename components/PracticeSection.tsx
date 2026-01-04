import React, { useState } from 'react';
import { PRACTICE_CONTENT } from '../constants';
import { PenTool, Layout, ChevronRight, Settings, Copy } from 'lucide-react';
import { GlossaryText } from './Glossary';

export const PracticeSection: React.FC = () => {
  const [activePhase, setActivePhase] = useState(0);
  const [scriptText, setScriptText] = useState(`INT. AULA DE DIBUIX - DIA

MARIA
(Nerviosa)
No sé si aprovaré aquest examen.

JOAN
Tranquil·la, has estudiat molt.`);

  // State for the interactive Technical Script Generator
  const [techScript, setTechScript] = useState({
    scene: "1",
    shot: "3",
    type: "PM (Pla Mitjà)",
    angle: "Normal",
    movement: "Estàtic",
    action: "L'alumne aixeca la mà per preguntar.",
    audio: "Soroll de fons de classe."
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="border-b border-gray-200 pb-6">
        <span className="text-cinema-accent font-bold tracking-wider text-sm uppercase">Document 2: Guia Pràctica</span>
        <h1 className="text-3xl font-bold text-cinema-900 mt-2">Fases del Guió i Storyboard</h1>
        <p className="text-gray-600 mt-2">D'una idea a la pantalla: l'embut de creació.</p>
      </header>

      {/* Phases Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {PRACTICE_CONTENT.writing.phases.map((phase, idx) => (
          <button
            key={idx}
            onClick={() => setActivePhase(idx)}
            className={`p-3 rounded-lg text-sm font-medium transition-all ${
              activePhase === idx 
                ? 'bg-cinema-900 text-white shadow-lg transform scale-105' 
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {phase.name.split(':')[0]}
          </button>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-md">
        <h2 className="text-2xl font-bold text-cinema-800 mb-2">
          <GlossaryText text={PRACTICE_CONTENT.writing.phases[activePhase].name} />
        </h2>
        <div className="text-gray-600 text-lg mb-6">
          <GlossaryText text={PRACTICE_CONTENT.writing.phases[activePhase].desc} />
        </div>
        
        {/* Dynamic Content based on Phase */}
        {activePhase === 0 && (
           <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
             <h3 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">
               <PenTool size={16}/> 
               <GlossaryText text="Fórmula Logline" />
             </h3>
             <p className="font-mono bg-white p-3 rounded border border-yellow-100 text-center text-gray-800">
               PROTAGONISTA + OBJECTIU + CONFLICTE
             </p>
             <p className="text-sm mt-2 text-yellow-700 italic">"Un jove hobbit ha de creuar un món perillós per destruir un anell abans que un senyor fosc domini la terra."</p>
           </div>
        )}

        {activePhase === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-blue-50 p-4 rounded text-center">
               <span className="block text-2xl font-bold text-blue-600 mb-1">Present</span>
               <span className="text-xs text-blue-800 uppercase font-bold">Temps Verbal</span>
             </div>
             <div className="bg-blue-50 p-4 rounded text-center">
               <span className="block text-2xl font-bold text-blue-600 mb-1">3a</span>
               <span className="text-xs text-blue-800 uppercase font-bold">Persona</span>
             </div>
             <div className="bg-red-50 p-4 rounded text-center border border-red-100">
               <span className="block text-2xl font-bold text-red-600 mb-1">NO</span>
               <span className="text-xs text-red-800 uppercase font-bold">Hi ha diàlegs</span>
             </div>
          </div>
        )}

        {activePhase === 2 && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2">Estructura Estàndard</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center font-mono text-xs font-bold">1</span> Encapçalament (INT/EXT)</li>
                <li className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center font-mono text-xs font-bold">2</span> Acció (Visuals)</li>
                <li className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center font-mono text-xs font-bold">3</span> Personatge (Centrat)</li>
                <li className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-gray-200 flex items-center justify-center font-mono text-xs font-bold">4</span> Diàleg</li>
              </ul>
              <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-xs text-red-700">
                ⚠️ IMPORTANT: No posis indicacions de càmera (Zoom, Travelling) al guió literari!
              </div>
            </div>
            
            <div className="bg-gray-900 rounded-lg p-1 pt-6 relative shadow-inner">
               <div className="absolute top-2 left-3 text-[10px] text-gray-500 font-mono">EDITOR DE GUIÓ (SIMULAT)</div>
               <textarea
                value={scriptText}
                onChange={(e) => setScriptText(e.target.value)}
                className="w-full h-48 bg-gray-100 text-gray-900 font-mono text-sm p-4 rounded outline-none"
                spellCheck={false}
               />
               <p className="text-xs text-gray-400 mt-1 text-center font-mono">Courier New 12pt</p>
            </div>
          </div>
        )}

        {activePhase === 3 && (
          <div className="space-y-8">
            {/* Static Example Table */}
            <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Exemple</h3>
              <div className="overflow-x-auto border rounded-lg">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-left">
                      <th className="p-2 border"><GlossaryText text="Escena" /></th>
                      <th className="p-2 border"><GlossaryText text="Pla" /></th>
                      <th className="p-2 border"><GlossaryText text="Enquadrament" /></th>
                      <th className="p-2 border"><GlossaryText text="Acció" /></th>
                      <th className="p-2 border"><GlossaryText text="Àudio" /></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                        <td className="p-2 border text-center">1</td>
                        <td className="p-2 border text-center">1</td>
                        <td className="p-2 border"><span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-xs font-bold">PP</span></td>
                        <td className="p-2 border">La Maria mira el rellotge.</td>
                        <td className="p-2 border italic">Tic-tac fort.</td>
                    </tr>
                    <tr>
                        <td className="p-2 border text-center">1</td>
                        <td className="p-2 border text-center">2</td>
                        <td className="p-2 border"><span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs font-bold">PD</span></td>
                        <td className="p-2 border">Agulles marquen 9:05.</td>
                        <td className="p-2 border italic">Timbre institut.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Interactive Generator */}
            <div className="bg-gray-50 p-5 rounded-lg border-2 border-dashed border-gray-300">
               <div className="flex items-center gap-2 mb-4 text-cinema-900">
                  <Settings className="w-5 h-5" />
                  <h3 className="font-bold">Generador Interactiu de Guió Tècnic</h3>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                  {/* Selectors */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">Tipus de Pla</label>
                    <select 
                      value={techScript.type}
                      onChange={(e) => setTechScript({...techScript, type: e.target.value})}
                      className="w-full p-2 rounded border border-gray-300 text-sm"
                    >
                      <option>GPG (Gran Pla General)</option>
                      <option>PG (Pla General)</option>
                      <option>PA (Pla Americà)</option>
                      <option>PM (Pla Mitjà)</option>
                      <option>PP (Primer Pla)</option>
                      <option>PD (Pla Detall)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">Angulació</label>
                    <select 
                      value={techScript.angle}
                      onChange={(e) => setTechScript({...techScript, angle: e.target.value})}
                      className="w-full p-2 rounded border border-gray-300 text-sm"
                    >
                      <option>Normal</option>
                      <option>Picat</option>
                      <option>Contrapicat</option>
                      <option>Zenital</option>
                      <option>Nadir</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-600">Moviment</label>
                    <select 
                      value={techScript.movement}
                      onChange={(e) => setTechScript({...techScript, movement: e.target.value})}
                      className="w-full p-2 rounded border border-gray-300 text-sm"
                    >
                      <option>Estàtic</option>
                      <option>Panoràmica (Horitzontal)</option>
                      <option>Tilt (Vertical)</option>
                      <option>Travelling</option>
                      <option>Zoom</option>
                      <option>Càmera en mà</option>
                    </select>
                  </div>
                  
                  <div className="md:col-span-2 lg:col-span-3 grid md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600">Acció Visual</label>
                        <input 
                          type="text" 
                          value={techScript.action}
                          onChange={(e) => setTechScript({...techScript, action: e.target.value})}
                          placeholder="Descriu què passa..."
                          className="w-full p-2 rounded border border-gray-300 text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600">Àudio</label>
                        <input 
                          type="text" 
                          value={techScript.audio}
                          onChange={(e) => setTechScript({...techScript, audio: e.target.value})}
                          placeholder="Diàleg o efectes..."
                          className="w-full p-2 rounded border border-gray-300 text-sm"
                        />
                      </div>
                  </div>
               </div>

               {/* Live Preview */}
               <div className="mt-4">
                 <p className="text-xs text-gray-500 mb-1 font-mono">VISTA PRÈVIA FILA DE TAULA:</p>
                 <div className="bg-white border-2 border-cinema-900 rounded overflow-hidden shadow-sm">
                   <table className="w-full text-sm">
                     <thead>
                       <tr className="bg-cinema-900 text-white text-xs">
                         <th className="p-2 w-16 text-center">ESC</th>
                         <th className="p-2 w-16 text-center">PLA</th>
                         <th className="p-2 w-1/4">ENQUADRAMENT</th>
                         <th className="p-2">ACCIÓ / MOVIMENT</th>
                         <th className="p-2 w-1/4">ÀUDIO</th>
                       </tr>
                     </thead>
                     <tbody>
                       <tr className="bg-yellow-50">
                         <td className="p-3 text-center font-bold border-r">{techScript.scene}</td>
                         <td className="p-3 text-center font-bold border-r">{techScript.shot}</td>
                         <td className="p-3 border-r">
                           <span className="block font-bold text-cinema-accent">{techScript.type.split(' ')[0]}</span>
                           <span className="text-xs text-gray-600">{techScript.angle}</span>
                         </td>
                         <td className="p-3 border-r">
                           <p className="mb-1">{techScript.action}</p>
                           <span className="text-xs bg-gray-200 px-1 rounded text-gray-700 font-mono">
                              [{techScript.movement.toUpperCase()}]
                           </span>
                         </td>
                         <td className="p-3 italic text-gray-600">
                           {techScript.audio}
                         </td>
                       </tr>
                     </tbody>
                   </table>
                 </div>

                 {/* Plain Text Visualization */}
                 <div className="mt-4 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <p className="text-xs text-gray-500 font-mono uppercase">FORMAT TEXT:</p>
                      <Copy size={12} className="text-gray-400" />
                    </div>
                    <div className="bg-gray-800 text-green-400 p-3 rounded border border-gray-700 font-mono text-xs break-all shadow-inner">
                        {`ESC ${techScript.scene} | PLA ${techScript.shot} | ${techScript.type.split(' ')[0]} / ${techScript.angle} | ${techScript.movement} | ${techScript.action} | ${techScript.audio}`}
                    </div>
                 </div>
               </div>

            </div>
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
        <div className="flex items-center gap-3 border-b border-gray-200 pb-4 mb-4">
           <Layout className="w-6 h-6 text-cinema-accent" />
           <h2 className="text-xl font-bold">{PRACTICE_CONTENT.storyboard.title}</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-6">
           <div className="flex-1">
             <div className="mb-4 text-gray-700">
               <GlossaryText text={PRACTICE_CONTENT.storyboard.desc} />
             </div>
             <ul className="space-y-2">
               {PRACTICE_CONTENT.storyboard.elements.map((el, i) => (
                 <li key={i} className="flex items-center gap-2 text-sm font-medium text-gray-800">
                    <ChevronRight size={16} className="text-cinema-gold"/> 
                    <GlossaryText text={el} />
                 </li>
               ))}
             </ul>
           </div>
           <div className="flex-1 flex justify-center items-center">
              <div className="w-64 h-48 border-4 border-gray-800 bg-white relative flex items-center justify-center shadow-lg group">
                  <div className="absolute top-2 left-2 text-xs font-bold bg-gray-200 px-1">ESC 1 - PLA 3</div>
                  <div className="text-gray-300 text-6xl font-thin select-none group-hover:text-cinema-accent transition-colors">+</div>
                  <span className="absolute bottom-2 text-xs text-gray-500">Dibuix esquemàtic</span>
              </div>
           </div>
        </div>
      </section>

      <div className="bg-cinema-900 text-white p-6 rounded-xl mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
         <div>
           <h3 className="font-bold text-lg text-cinema-gold mb-1">Activitat Suggerida</h3>
           <p className="text-sm text-gray-300">Crea el Guió Tècnic de la teva primera escena i dibuixa 6 vinyetes d'Storyboard.</p>
         </div>
         <button className="bg-cinema-accent hover:bg-red-600 px-6 py-2 rounded font-bold transition-colors shadow-lg shadow-red-900/50">
           Comença Ara
         </button>
      </div>
    </div>
  );
};