'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface VoiceNotePlayerProps {
  durationSecs: number;
  isOwn?: boolean;
}

export default function VoiceNotePlayer({ durationSecs, isOwn = false }: VoiceNotePlayerProps) {
  const [playing, setPlaying] = useState(false);

  const formatDuration = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const bars = Array.from({ length: 24 }, (_, i) => {
    const heights = [3, 6, 10, 14, 18, 14, 20, 12, 8, 16, 22, 18, 10, 14, 20, 16, 12, 8, 14, 18, 10, 6, 12, 4];
    return heights[i] || 8;
  });

  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 rounded-2xl max-w-[220px]',
        isOwn ? 'bg-white/20' : 'bg-neutral-sage'
      )}
    >
      <button
        onClick={() => setPlaying((p) => !p)}
        className={cn(
          'w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-colors',
          isOwn ? 'bg-white/30 hover:bg-white/40' : 'bg-primary hover:bg-primary/90'
        )}
      >
        <span
          className={cn(
            'material-symbols-outlined text-[18px]',
            isOwn ? 'text-white' : 'text-white'
          )}
        >
          {playing ? 'pause' : 'play_arrow'}
        </span>
      </button>
      <div className="flex items-end gap-[2px] h-7 flex-1">
        {bars.map((h, i) => (
          <div
            key={i}
            className={cn(
              'w-[2px] rounded-full transition-all',
              isOwn ? 'bg-white/60' : 'bg-primary/40',
              playing && i < bars.length / 2 && (isOwn ? 'bg-white' : 'bg-primary')
            )}
            style={{ height: `${h}px` }}
          />
        ))}
      </div>
      <span
        className={cn('text-xs font-medium flex-shrink-0', isOwn ? 'text-white/80' : 'text-text-muted')}
      >
        {formatDuration(durationSecs)}
      </span>
    </div>
  );
}
