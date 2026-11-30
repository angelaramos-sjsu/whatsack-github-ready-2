import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { connectorCopy } from '../../community/copy';
import { ProgramMatch, UiLanguage } from '../../community/types';

interface ProgramCardProps {
  match: ProgramMatch;
  uiLanguage: UiLanguage;
  onChangePreferences: () => void;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({ match, uiLanguage, onChangePreferences }) => {
  const { program } = match;
  const c = connectorCopy[uiLanguage];
  const titleId = `program-title-${program.id}`;

  return (
    <article aria-labelledby={titleId} className="flex flex-col gap-3 rounded-2xl border border-emerald-200 bg-white p-5">
      <div>
        <h3 id={titleId} className="text-lg font-bold text-slate-900">{program.organization}</h3>
        <p className="mt-1 text-sm text-slate-700">{program.activityName[uiLanguage]}</p>
      </div>
      <p className="flex items-start gap-2 text-sm text-slate-700">
        <MapPin className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
        {program.address || program.city}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-3">
        {program.officialSource && (
          <a href={program.officialSource} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800">
            {c.viewSource}<span className="sr-only"> ({program.organization})</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
        <button type="button" onClick={onChangePreferences} className="min-h-[44px] text-sm font-bold text-emerald-800 underline">
          {c.changePreferences}
        </button>
      </div>
    </article>
  );
};
