import React from 'react';
import { MessageCircle, X } from 'lucide-react';
import type { Language } from '../types';

export const SproutMascot: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img src="/sackie-businessman.png" alt="" className={`rounded-lg object-contain ${className}`} />
);

interface SproutAssistantProps {
  currentLanguage: Language;
  onOpenChat: () => void;
  showGreeting: boolean;
  onDismissGreeting: () => void;
}

/** A nonintrusive, user-invoked launcher for the existing scripted chat. */
export const SproutAssistant: React.FC<SproutAssistantProps> = ({ currentLanguage, onOpenChat, showGreeting, onDismissGreeting }) => {
  const isEnglish = currentLanguage === 'en';

  return (
    <aside className="sprout-helper" aria-label={isEnglish ? 'Ask Sackie' : 'Preguntar a Sackie'}>
      {showGreeting && (
        <div className="sprout-helper-bubble">
          <button
            type="button"
            onClick={onDismissGreeting}
            className="sprout-helper-dismiss"
            aria-label={isEnglish ? 'Hide assistant introduction' : 'Ocultar introducción de ayuda'}
          >
            <X aria-hidden="true" size={16} />
          </button>
          <p className="sprout-helper-greeting">
            {isEnglish ? "Hi! I'm Sackie." : '¡Hola! Soy Sackie.'}
          </p>
          <p className="sprout-helper-description">
            {isEnglish
              ? 'Need help finding local support? Ask me.'
              : '¿Busca ayuda en su comunidad? Pregúnteme.'}
          </p>
        </div>
      )}
      <button
        type="button"
        onClick={onOpenChat}
        className="sprout-helper-button"
        aria-label={isEnglish ? 'Ask Sackie' : 'Preguntar a Sackie'}
        title={isEnglish ? 'Ask Sackie' : 'Preguntar a Sackie'}
      >
        <SproutMascot className="sprout-helper-character" />
        <span className="sprout-helper-chat-icon" aria-hidden="true"><MessageCircle size={18} /></span>
      </button>
      <span className="sprout-helper-label" aria-hidden="true">{isEnglish ? 'Ask Sackie' : 'Preguntar a Sackie'}</span>
    </aside>
  );
};
