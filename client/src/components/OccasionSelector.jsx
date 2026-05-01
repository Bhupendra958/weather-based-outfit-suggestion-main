import React from 'react';

const occasions = [
  { id: 'casual', label: 'Casual', badge: 'C', color: 'from-blue-400 to-blue-600' },
  { id: 'work', label: 'Work', badge: 'W', color: 'from-slate-400 to-slate-600' },
  { id: 'formal', label: 'Formal', badge: 'F', color: 'from-gray-700 to-gray-900' },
  { id: 'party', label: 'Party', badge: 'P', color: 'from-purple-400 to-pink-600' },
  { id: 'date', label: 'Date', badge: 'D', color: 'from-rose-400 to-red-600' },
  { id: 'travel', label: 'Travel', badge: 'T', color: 'from-cyan-400 to-sky-600' },
  { id: 'Sports/Active', label: 'Sports', badge: 'S', color: 'from-orange-400 to-amber-600' },
];

const OccasionSelector = ({ selected, onSelect }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <h3 className="text-xl font-light mb-4 text-center text-[var(--text-primary)] opacity-90">Select an occasion</h3>

      <div
        className="
          relative
          flex flex-wrap justify-center gap-4
          rounded-3xl border border-white/30
          bg-black/40 p-6
          shadow-[0_0_20px_rgba(255,255,255,0.1)]
          backdrop-blur-md
        "
      >
        {occasions.map((occasion) => {
          const isSelected = selected === occasion.id;

          return (
            <button
              key={occasion.id}
              onClick={() => onSelect(isSelected ? null : occasion.id)}
              className={`
                group relative flex items-center gap-2 overflow-hidden rounded-full border
                pl-3 pr-5 py-2.5 transition-all duration-300 ease-out
                ${
                  isSelected
                    ? 'scale-105 border-white/80 bg-black/80 shadow-[0_0_15px_rgba(255,255,255,0.5)]'
                    : 'border-white/30 bg-black/40 hover:border-white/60 hover:bg-black/60 hover:shadow-[0_0_10px_rgba(255,255,255,0.2)]'
                }
              `}
            >
              <div
                className={`
                  absolute inset-0 bg-gradient-to-r ${occasion.color}
                  opacity-20 transition-opacity group-hover:opacity-30
                  ${isSelected ? 'opacity-100' : ''}
                `}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10 pointer-events-none" />

              <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xs font-semibold">
                {occasion.badge}
              </span>
              <span
                className={`
                  relative z-10 text-sm font-medium tracking-wide
                  ${isSelected ? 'text-white' : 'text-[var(--text-primary)]'}
                `}
              >
                {occasion.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OccasionSelector;
