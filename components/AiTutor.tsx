import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Sparkles, Loader2, Video, PenTool } from 'lucide-react';
import { ChatMessage } from '../types';

export const AiTutor: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hola! Sóc el teu assistent de producció virtual. Puc ajudar-te a generar idees per a un 'Logline', explicar conceptes de muntatge o revisar el format del teu guió. Què necessites?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const systemPrompt = `
      Ets un professor expert de cinema per a l'assignatura "Cultura Audiovisual". 
      Estàs ajudant a un alumne amb la "Unitat 3: La Imatge en Moviment".
      
      Context de la unitat:
      - Narrativa: El·lipsi, Flashback, Flashforward, Raccord.
      - Muntatge: Lineal, Paral·lel, Invertit, Narratiu, Expressiu, Ideològic.
      - Transicions: Tall, Encadenat, Fosa, Cortineta.
      - Guió: Idea, Logline (Protagonista+Objectiu+Conflicte), Sinopsi (present, 3a persona), Guió Literari (Courier New), Guió Tècnic.
      
      Instruccions:
      1. Respon sempre en català.
      2. Sigues didàctic, breu i encoratjador.
      3. Si l'alumne demana un exemple de logline, segueix estrictament la fórmula: Protagonista + Objectiu + Conflicte.
      4. Si pregunta per muntatge, utilitza exemples de pel·lícules famoses si escau.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: systemPrompt,
        }
      });

      const text = response.text || "Ho sento, he tingut un problema pensant la resposta.";
      setMessages(prev => [...prev, { role: 'model', text }]);

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Error de connexió amb l'assistent.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
      <div className="bg-cinema-900 p-4 flex items-center gap-2 text-white">
        <Sparkles className="w-5 h-5 text-cinema-gold" />
        <h2 className="font-bold">Assistent AI de Direcció</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-lg text-sm ${
              msg.role === 'user' 
                ? 'bg-cinema-700 text-white rounded-br-none' 
                : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
            } ${msg.isError ? 'bg-red-50 text-red-600 border-red-200' : ''}`}>
              {msg.text.split('\n').map((line, i) => (
                <p key={i} className={i > 0 ? 'mt-2' : ''}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 p-3 rounded-lg rounded-bl-none shadow-sm flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-cinema-accent" />
              <span className="text-xs text-gray-500">Escrivint guió...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-2 bg-gray-100 border-t border-gray-200 flex gap-2 overflow-x-auto">
        <button onClick={() => handleQuickPrompt("Dona'm un exemple de Logline de ciència-ficció.")} className="whitespace-nowrap px-3 py-1 bg-white border border-gray-300 rounded-full text-xs hover:bg-gray-50 text-cinema-700 flex items-center gap-1">
          <PenTool size={12}/> Idea Logline
        </button>
        <button onClick={() => handleQuickPrompt("Explica'm l'efecte Kuleshov amb un exemple.")} className="whitespace-nowrap px-3 py-1 bg-white border border-gray-300 rounded-full text-xs hover:bg-gray-50 text-cinema-700 flex items-center gap-1">
          <Video size={12}/> Efecte Kuleshov
        </button>
        <button onClick={() => handleQuickPrompt("Quina diferència hi ha entre Guió Literari i Tècnic?")} className="whitespace-nowrap px-3 py-1 bg-white border border-gray-300 rounded-full text-xs hover:bg-gray-50 text-cinema-700 flex items-center gap-1">
          ? Diferències Guió
        </button>
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Pregunta sobre guió o muntatge..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cinema-accent focus:border-transparent text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-2 bg-cinema-900 text-white rounded-lg hover:bg-cinema-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};