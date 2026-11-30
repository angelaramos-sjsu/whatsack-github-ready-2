import React, { useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import type { Language } from '../types';
import { useSpeech } from './SpeechProvider';

export function AnswerSpeaker({ id, language, text }: { id: string; language: Language; text: string }) {
  const { supported, status, current, problem, speakItem, stop } = useSpeech();
  const [attempted, setAttempted] = useState(false);
  const active = current?.id === id;
  const playing = active && status !== 'idle';
  const spanish = language === 'es';
  const readLabel = spanish ? 'Leer respuesta en voz alta' : 'Read answer aloud';
  const label = playing ? (spanish ? 'Detener lectura' : 'Stop reading') : readLabel;
  const feedback = attempted && !supported
    ? (spanish ? 'Este navegador no admite la lectura en voz alta.' : 'Read aloud is unavailable in this browser.')
    : active && problem;
  return (
    <>
      <button type="button" aria-label={label} title={label} aria-pressed={playing}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-emerald-300 hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-300"
        onClick={() => {
          setAttempted(true);
          if (playing) stop();
          else if (supported) speakItem({ id, kind: 'chat', label: readLabel, language, text: text.replace(/\*\*/g, '').replace(/https?:\/\/\S+/g, '') });
        }}>
        {playing ? <Square size={16} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
      </button>
      {feedback && <span role="status" lang={language} className="text-xs font-normal text-slate-200">{feedback}</span>}
    </>
  );
}
