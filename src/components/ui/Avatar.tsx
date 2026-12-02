import React from 'react';
import { cn, getInitials } from '../../lib/utils';

interface AvatarProps {
  name: string;
  bg?: string;
  textColor?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  badge?: React.ReactNode;
}

const SIZE_MAP = {
  xs: 'w-7 h-7 text-[11px]',
  sm: 'w-9 h-9 text-[13px]',
  md: 'w-11 h-11 text-[15px]',
  lg: 'w-14 h-14 text-[18px]',
  xl: 'w-16 h-16 text-[20px]',
};

export const Avatar: React.FC<AvatarProps> = ({
  name,
  bg = '#DCEEFB',
  textColor = '#0A66C2',
  size = 'md',
  className,
  badge,
}) => {
  return (
    <div className={cn('relative inline-flex shrink-0 items-center justify-center', className)}>
      <div
        className={cn(
          'rounded-full flex items-center justify-center font-semibold select-none border border-black/5',
          SIZE_MAP[size]
        )}
        style={{ backgroundColor: bg, color: textColor }}
        aria-label={name}
      >
        {getInitials(name)}
      </div>
      {badge && (
        <div className="absolute -bottom-0.5 -right-0.5">{badge}</div>
      )}
    </div>
  );
};
