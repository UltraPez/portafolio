import { useId, useState } from 'react';

import { SECTION_ACCENTS } from '../../constants/scene.js';

// Punto de interés: el marcador pulsable sobre un elemento del paisaje.
// Es un botón real, con foco y teclado.

export function SceneHotspot({ hotspot, animated, onSelect }) {
  const labelId = useId();
  const [isActive, setIsActive] = useState(false);
  const { x, y, label, hint } = hotspot;

  const accent = SECTION_ACCENTS[hotspot.section];

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(hotspot, event.currentTarget);
    }
  }

  const labelWidth = Math.max(label.length, hint.length) * 8.2 + 34;

  return (
    <g
      role="button"
      tabIndex={0}
      aria-labelledby={labelId}
      onClick={(event) => onSelect(hotspot, event.currentTarget)}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      className="scene-hotspot"
      style={{ cursor: 'pointer' }}
    >
      <title id={labelId}>{`${label} — ${hint}`}</title>

      <circle cx={x} cy={y} r="46" fill="transparent" />

      {animated && (
        <circle
          cx={x}
          cy={y}
          r="13"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          className="scene-hotspot-ring"
          style={{ transformOrigin: `${x}px ${y}px` }}
        />
      )}

      <circle
        cx={x}
        cy={y}
        r={isActive ? 16 : 11}
        fill={accent}
        opacity={isActive ? 1 : 0.9}
        style={{ transition: 'r var(--duration-default) ease-out' }}
      />
      <circle cx={x} cy={y} r="4.5" fill="#ffffff" opacity="0.9" />

      {isActive && (
        <g transform={`translate(${x - labelWidth / 2}, ${y - 74})`}>
          <rect
            width={labelWidth}
            height="52"
            rx="14"
            fill="var(--scene-sky-top)"
            stroke={accent}
            strokeWidth="2"
            opacity="0.97"
          />
          <text
            x={labelWidth / 2}
            y="21"
            textAnchor="middle"
            fill="var(--scene-star)"
            fontSize="16"
            fontWeight="600"
            fontFamily="var(--font-heading)"
          >
            {label}
          </text>
          <text
            x={labelWidth / 2}
            y="40"
            textAnchor="middle"
            fill={accent}
            fontSize="14"
            fontFamily="var(--font-body)"
          >
            {hint}
          </text>
        </g>
      )}
    </g>
  );
}
