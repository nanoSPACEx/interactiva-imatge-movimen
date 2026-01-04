import React, { useState } from 'react';
import { GLOSSARY } from '../constants';

interface GlossaryTermProps {
  term: string;
  children: React.ReactNode;
}

export const GlossaryTerm: React.FC<GlossaryTermProps> = ({ term, children }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Find definition case-insensitive if needed, currently exact match from constants keys
  const definition = GLOSSARY[term] || GLOSSARY[Object.keys(GLOSSARY).find(k => k.toLowerCase() === term.toLowerCase()) || ''];

  if (!definition) {
    return <span className="font-semibold text-cinema-900">{children}</span>;
  }

  return (
    <span 
      className="relative inline-block cursor-help group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="border-b-2 border-cinema-gold border-dotted font-semibold text-cinema-900 group-hover:bg-yellow-100 transition-colors">
        {children}
      </span>
      
      {/* Tooltip */}
      <div className={`
        absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-64 p-3 
        bg-cinema-900 text-white text-xs rounded-lg shadow-xl z-50
        transition-all duration-200 pointer-events-none
        ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
      `}>
        <div className="font-bold text-cinema-gold mb-1 uppercase tracking-wider text-[10px]">{term}</div>
        <div className="leading-relaxed">{definition}</div>
        {/* Arrow */}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1 border-4 border-transparent border-t-cinema-900"></div>
      </div>
    </span>
  );
};

export const GlossaryText: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;

  // Create a regex pattern from glossary keys
  // Sort keys by length descending to match longest terms first (e.g. "Guió Tècnic" before "Guió")
  const keys = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${keys.join('|')})`, 'gi');

  const parts = text.split(pattern);

  return (
    <span>
      {parts.map((part, i) => {
        // Check if this part matches a glossary key (case insensitive)
        const matchedKey = keys.find(k => k.toLowerCase() === part.toLowerCase());
        if (matchedKey) {
          return <GlossaryTerm key={i} term={matchedKey}>{part}</GlossaryTerm>;
        }
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
};