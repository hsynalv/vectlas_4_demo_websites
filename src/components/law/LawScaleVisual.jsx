/**
 * Hero için vektör adalet terazisi — primitif 3D yerine kurumsal görünüm.
 */
function ScalePan({ x }) {
  return (
    <g transform={`translate(${x} 8)`}>
      <path
        d="M-1.5 0 L-6 26 M1.5 0 L6 26 M-4.5 13 L4.5 13"
        stroke="#c4a035"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <ellipse cx="0" cy="30" rx="2.5" ry="1.8" fill="#9a7b1a" />
      <path
        d="M-42 34 Q0 64 42 34 L38 44 Q0 70 -38 44 Z"
        fill="url(#law-bowl)"
        stroke="#5c4a1a"
        strokeWidth="0.75"
      />
      <ellipse cx="0" cy="34" rx="42" ry="8" fill="#d4af37" />
      <ellipse cx="0" cy="36" rx="36" ry="5" fill="#f0dfa0" opacity="0.35" />
    </g>
  );
}

export default function LawScaleVisual({ className = "" }) {
  const pivotY = 132;

  return (
    <svg
      viewBox="0 0 360 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="law-brass" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#f3e5c4" />
          <stop offset="28%" stopColor="#d4af37" />
          <stop offset="55%" stopColor="#a67c00" />
          <stop offset="100%" stopColor="#5c4a1a" />
        </linearGradient>
        <linearGradient id="law-brass-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7a6548" />
          <stop offset="100%" stopColor="#2e281c" />
        </linearGradient>
        <radialGradient id="law-spot" cx="50%" cy="22%" r="70%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="law-bowl" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2c56d" />
          <stop offset="45%" stopColor="#b8922a" />
          <stop offset="100%" stopColor="#5c4818" />
        </linearGradient>
      </defs>

      <rect width="360" height="440" fill="url(#law-spot)" />

      <ellipse cx="180" cy="402" rx="120" ry="15" fill="#05080f" opacity="0.5" />

      <path
        d="M88 372 L272 372 L256 396 L104 396 Z"
        fill="url(#law-brass-dark)"
        stroke="#1a1610"
        strokeWidth="0.6"
      />
      <path
        d="M104 354 L256 354 L244 372 L116 372 Z"
        fill="url(#law-brass)"
        stroke="#4a3d22"
        strokeWidth="0.6"
      />

      <rect x="156" y={pivotY + 4} width="48" height="218" rx="4" fill="url(#law-brass)" stroke="#5c4a1a" strokeWidth="0.5" />
      <ellipse cx="180" cy={pivotY + 4} rx="32" ry="10" fill="#edd9a8" stroke="#8b6914" strokeWidth="0.6" />

      <path
        d="M166 132 L180 108 L194 132 Z"
        fill="url(#law-brass)"
        stroke="#6b5420"
        strokeWidth="0.5"
      />
      <rect x="174" y={pivotY - 6} width="12" height="14" rx="2" fill="#f5e6c8" stroke="#8b6914" strokeWidth="0.5" />

      <g transform={`translate(180 ${pivotY})`}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="-2 0 0; 2 0 0; -2 0 0"
          dur="8s"
          repeatCount="indefinite"
          additive="sum"
        />
        <rect x="-138" y="-6" width="276" height="12" rx="6" fill="url(#law-brass)" />
        <circle cx="0" cy="0" r="8" fill="#f8edd0" stroke="#9a7b1a" strokeWidth="1" />
        <ScalePan x={-138} />
        <ScalePan x={138} />
      </g>
    </svg>
  );
}
