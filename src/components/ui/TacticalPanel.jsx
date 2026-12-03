// src/components/ui/TacticalPanel.jsx

/**
 * Reusable bordered HUD container using React's `children` composition pattern.
 * Provides consistent industrial framing across every portfolio module.
 */
export default function TacticalPanel({
  label,
  rightText,
  accentTop = true,
  className = '',
  children,
}) {
  return (
    <div
      className={`border border-signal-orange/50 bg-chassis ${
        accentTop ? 'border-t-4 border-t-signal-orange' : ''
      } ${className}`}
    >
      {(label || rightText) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gridline bg-panel px-4 py-2 font-mono text-[11px] tracking-widest uppercase">
          {label && (
            <span className="inline-block bg-bone px-2 py-0.5 font-bold text-void">{label}</span>
          )}
          {rightText && <span className="text-ash">{rightText}</span>}
        </div>
      )}
      <div className="p-5 sm:p-6">{children}</div>
    </div>
  );
}
