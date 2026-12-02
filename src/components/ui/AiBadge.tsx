import React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AiBadgeProps {
  label?: string;
  compact?: boolean;
  className?: string;
}

export const AiBadge: React.FC<AiBadgeProps> = ({
  label = 'AI-generated · review before sending',
  compact = false,
  className,
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium ai-gradient-border px-2 py-0.5',
        compact ? 'text-[10px]' : 'text-[11px]',
        className
      )}
    >
      <Sparkles className="w-3 h-3 text-[#6366F1] shrink-0" />
      <span className="bg-gradient-to-r from-[#0A66C2] to-[#7C3AED] bg-clip-text text-transparent">
        {label}
      </span>
    </span>
  );
};
