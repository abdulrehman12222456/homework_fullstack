import { Zap, Droplet, PaintRoller, BrushCleaning, Wrench } from 'lucide-react';

// Same line style as the lucide icons, drawn to match the Figma design
function Svg({ size, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const Mallet = ({ size }) => (
  <Svg size={size}>
    <g transform="rotate(45 12 12)">
      <rect x="8.5" y="2" width="7" height="6.5" rx="0.8" />
      <rect x="10.5" y="8.5" width="3" height="13" rx="0.8" />
    </g>
  </Svg>
);

const AirFlow = ({ size }) => (
  <Svg size={size}>
    <path d="M12 3v18" />
    <path d="M5 8h14" />
    <path d="M8 5 5 8l3 3" />
    <path d="M5 16h14" />
    <path d="m16 13 3 3-3 3" />
  </Svg>
);

// Icon keys come from the backend (Service.icon)
const ICONS = {
  zap: (p) => <Zap {...p} strokeWidth={1.7} aria-hidden="true" />,
  droplet: (p) => <Droplet {...p} strokeWidth={1.7} aria-hidden="true" />,
  hammer: Mallet,
  'paint-roller': (p) => <PaintRoller {...p} strokeWidth={1.7} aria-hidden="true" />,
  'air-vent': AirFlow,
  broom: (p) => <BrushCleaning {...p} strokeWidth={1.7} aria-hidden="true" />,
};

export default function ServiceIcon({ name, size = 26 }) {
  const Icon = ICONS[name] || ((p) => <Wrench {...p} strokeWidth={1.7} aria-hidden="true" />);
  return <Icon size={size} />;
}
