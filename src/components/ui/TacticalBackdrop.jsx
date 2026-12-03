// src/components/ui/TacticalBackdrop.jsx

/**
 * Full-viewport fixed atmospheric background.
 * Fills wide-screen negative space with deep crimson ambient glows,
 * blueprint gridlines, crosshair reticles, and faint outer-edge radar arcs
 * without altering any foreground UI component widths.
 */
export default function TacticalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"
    >
      {/* 1. Optional Custom Wallpaper Layer (drop public/images/bg-wallpaper.jpg to activate) */}
      <img
        src="/images/bg-wallpaper.jpg"
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
      />

      {/* 2. Deep Crimson Ambient Flank Lighting (fills wide-screen empty margins) */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 45% 55% at 0% 28%, rgba(200, 30, 43, 0.22), transparent 70%),
            radial-gradient(ellipse 45% 55% at 100% 68%, rgba(160, 18, 30, 0.20), transparent 70%),
            radial-gradient(ellipse 60% 35% at 50% 0%, rgba(200, 30, 43, 0.14), transparent 65%)
          `,
        }}
      />

      {/* 3. Architectural Blueprint Grid + Crosshair (+) Registration Marks */}
      <svg className="absolute inset-0 h-full w-full opacity-45" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Minor 32px technical sub-grid */}
          <pattern id="bg-subgrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(200, 30, 43, 0.10)"
              strokeWidth="1"
            />
          </pattern>

          {/* Major 160px blueprint sectors with '+' crosshair markers */}
          <pattern id="bg-majorgrid" width="160" height="160" patternUnits="userSpaceOnUse">
            <rect width="160" height="160" fill="url(#bg-subgrid)" />
            <path
              d="M 160 0 L 0 0 0 160"
              fill="none"
              stroke="rgba(200, 30, 43, 0.22)"
              strokeWidth="1"
            />
            {/* Crosshair (+) at sector intersections */}
            <path
              d="M 0 6 V 0 H 6 M 154 0 H 160 V 6 M 0 154 V 160 H 6"
              fill="none"
              stroke="rgba(244, 239, 236, 0.28)"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg-majorgrid)" />
      </svg>

      {/* 4. Left Flank: Oversized Slowly Rotating Tactical Radar Rings (Visible on wide screens) */}
      <svg
        viewBox="0 0 600 600"
        className="absolute top-1/2 -left-64 hidden h-150 w-150 -translate-y-1/2 opacity-30 animate-radar-spin xl:block"
        fill="none"
      >
        <circle cx="300" cy="300" r="280" stroke="#c81e2b" strokeWidth="1" strokeDasharray="6 10" />
        <circle cx="300" cy="300" r="215" stroke="#662029" strokeWidth="1" />
        <circle cx="300" cy="300" r="145" stroke="#c81e2b" strokeWidth="1" strokeDasharray="2 8" />
        <line x1="300" y1="0" x2="300" y2="600" stroke="#42141a" strokeWidth="1" />
        <line x1="0" y1="300" x2="600" y2="300" stroke="#42141a" strokeWidth="1" />
        <path
          d="M 300 20 A 280 280 0 0 1 510 115"
          stroke="#f4efec"
          strokeWidth="1.5"
          opacity="0.4"
        />
      </svg>

      {/* 5. Right Flank: Geometric Telemetry Arc & Elevation Scale */}
      <svg
        viewBox="0 0 500 800"
        className="absolute top-12 -right-32 hidden h-[85vh] w-125 opacity-30 xl:block"
        fill="none"
      >
        <circle cx="420" cy="400" r="320" stroke="#662029" strokeWidth="1" />
        <circle
          cx="420"
          cy="400"
          r="250"
          stroke="#c81e2b"
          strokeWidth="1"
          strokeDasharray="10 14"
        />
        {/* Vertical elevation scale ticks along the far right */}
        {Array.from({ length: 18 }).map((_, i) => {
          const y = 70 + i * 38;
          const isMajor = i % 3 === 0;
          return (
            <line
              key={i}
              x1={isMajor ? 330 : 352}
              y1={y}
              x2={372}
              y2={y}
              stroke={isMajor ? '#c81e2b' : '#662029'}
              strokeWidth={isMajor ? '1.5' : '1'}
            />
          );
        })}
      </svg>

      {/* 6. Slow Subtle Vertical CRT Scanline Beam */}
      <div className="absolute inset-x-0 h-32 bg-linear-to-b from-transparent via-signal-orange/10 to-transparent animate-bg-scan" />

      {/* 7. Edge Vignette (keeps focus anchored on your portfolio content) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 45%, rgba(8, 2, 3, 0.78) 100%)',
        }}
      />
    </div>
  );
}
