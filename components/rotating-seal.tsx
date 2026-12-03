import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Circular badge whose ring of text slowly rotates around a static centre icon. */
export function RotatingSeal({ text, icon, className }: { text: string; icon: ReactNode; className?: string }) {
  const id = useId().replace(/:/g, '');
  return (
    <div className={cn('rotating-seal', className)} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="rotating-seal-ring">
        <defs>
          <path id={`seal-${id}`} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text>
          <textPath href={`#seal-${id}`} textLength="232" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="rotating-seal-icon">{icon}</span>
    </div>
  );
}
