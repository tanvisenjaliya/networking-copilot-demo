import React from 'react';
import { Bookmark, Briefcase, MapPin, Sparkles } from 'lucide-react';
import { JobItem } from '../../types';
import { AiBadge } from '../ui/AiBadge';
import { cn } from '../../lib/utils';

interface JobsScreenProps {
  jobs: JobItem[];
  onToggleSave: (id: string) => void;
  onApplyWithCopilot: (job: JobItem) => void;
}

export const JobsScreen: React.FC<JobsScreenProps> = ({
  jobs,
  onToggleSave,
  onApplyWithCopilot,
}) => {
  return (
    <div className="space-y-2 pb-6">
      <div className="bg-white border-b border-linkedin-border px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-[17px] font-semibold text-linkedin-text">
            Recommended PM jobs
          </h1>
          <AiBadge label="Aligned to goal" compact />
        </div>
        <p className="text-[12px] text-linkedin-secondary mt-0.5">
          Warm connections inside these teams boost reply rate by 2.4×
        </p>
      </div>

      <div className="bg-white border-y border-linkedin-border divide-y divide-linkedin-border">
        {jobs.map(job => (
          <div key={job.id} className="p-4 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl bg-linkedin-blueLight flex items-center justify-center text-linkedin-blue shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[15px] font-semibold text-linkedin-text leading-snug">
                    {job.title}
                  </h2>
                  <p className="text-[13px] text-linkedin-text">{job.company}</p>
                  <p className="text-[12px] text-linkedin-secondary flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{job.location}</span>
                    <span>· {job.posted}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleSave(job.id)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5"
                aria-label="Save job"
              >
                <Bookmark
                  className={cn(
                    'w-5 h-5',
                    job.saved ? 'fill-linkedin-blue text-linkedin-blue' : 'text-linkedin-secondary'
                  )}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-linkedin-successLight text-linkedin-success">
                {job.badge}
              </span>
              <button
                type="button"
                onClick={() => onApplyWithCopilot(job)}
                className="px-3 py-1.5 rounded-full bg-linkedin-blue text-white text-[12px] font-semibold flex items-center gap-1 active:scale-95 transition"
              >
                <Sparkles className="w-3 h-3" />
                <span>Find warm intro</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
