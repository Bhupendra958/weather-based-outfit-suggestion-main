import React from 'react';

// Import local panel images
import panel1 from '../assets/hero_panels/panel_1.png';
import panel2 from '../assets/hero_panels/panel_2.png';
import panel3 from '../assets/hero_panels/panel_3.png';
import panel4 from '../assets/hero_panels/panel_4.png';

// Using generated local images for a cohesive 3-panel look
const heroImages = [
  panel1, // Female Casual
  panel2, // Male Sunglasses
  panel4, // Male Modern
];

const Hero = ({ children }) => {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden font-sans text-white transition-colors duration-500" style={{ background: 'var(--bg-primary)' }}>
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center opacity-20 animate-ambient-pan"
        style={{ backgroundImage: `url(${panel3})` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_32%),radial-gradient(circle_at_80%_15%,rgba(99,102,241,0.24),transparent_28%),linear-gradient(135deg,rgba(15,23,42,0.84),rgba(15,23,42,0.94))]" />
      <div className="absolute -left-16 top-28 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl animate-soft-float" />
      <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl animate-soft-float-delayed" />

      {/* LEFT COLUMN: Text Content */}
      <div className="relative z-20 order-2 flex h-full w-full flex-col justify-start px-6 pb-16 pt-40 sm:px-8 md:order-1 md:w-[40%] md:px-12 md:pt-36 lg:w-[35%] lg:px-16 lg:pt-40 xl:px-20">
        <div className="max-w-xl w-full space-y-8">

          {/* Main Headline */}
          <div className="space-y-4 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200 shadow-lg backdrop-blur-md animate-fade-in-up-delayed">
              Weather-led Style
            </div>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl md:text-6xl lg:text-7xl xl:text-8xl" style={{ color: 'var(--text-primary)' }}>
              Start<br />
              Planning<br />
              Outfits
            </h1>
            <p className="max-w-md text-base font-medium leading-relaxed sm:text-lg animate-fade-in-up-delayed" style={{ color: 'var(--text-secondary)' }}>
              Get personalized outfit recommendations based on real-time weather conditions in your location.
            </p>
          </div>

          <div className="grid max-w-lg grid-cols-3 gap-3 animate-fade-in-up-slow">
            {[
              { label: 'Live Weather', value: 'Now' },
              { label: 'Style Match', value: 'Smart' },
              { label: 'Saved Looks', value: 'Ready' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">{item.label}</p>
                <p className="mt-2 text-lg font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Action Area (Location Prompt) */}
          <div className="relative z-30 w-full pt-4 animate-fade-in-up-slow">
            {children}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Images */}
      <div className="relative order-1 h-[50vh] w-full overflow-hidden md:order-2 md:h-screen md:w-[60%] lg:w-[65%]">
        {/* Grid for images - 3 Columns with improved spacing */}
        <div className="w-full h-full grid grid-cols-3 pt-24 md:pt-32 lg:pt-40 pb-8 px-3 sm:px-4 md:px-6 gap-3 sm:gap-4 md:gap-6">
          {heroImages.map((src, idx) => (
            <div
              key={idx}
              className="group relative h-full w-full overflow-hidden rounded-2xl shadow-2xl animate-rise-in md:rounded-3xl"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <img
                src={src}
                alt={`Fashion Inspiration ${idx + 1}`}
                className="h-full w-full scale-100 object-cover object-center grayscale transition-all duration-700 ease-out will-change-transform group-hover:scale-105 group-hover:grayscale-0"
              />
              {/* Gradient overlay - theme aware */}
              <div className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-30" style={{ background: 'linear-gradient(to top, var(--bg-primary) 0%, transparent 60%)' }}></div>

              {/* Subtle border glow on hover */}
              <div className="absolute inset-0 rounded-2xl transition-colors duration-700 md:rounded-3xl" style={{ border: '1px solid var(--border-color)' }}></div>
              <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/80 backdrop-blur-md">
                Panel {idx + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Hero;
