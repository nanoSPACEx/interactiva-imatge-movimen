export type Tab = 'theory' | 'practice' | 'exercises';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface ScriptElement {
  type: 'slug' | 'action' | 'character' | 'dialogue' | 'parenthetical';
  content: string;
}

export enum TransitionType {
  CUT = 'CUT',
  DISSOLVE = 'DISSOLVE',
  FADE = 'FADE',
  WIPE = 'WIPE'
}