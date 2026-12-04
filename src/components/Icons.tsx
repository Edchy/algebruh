/** Small drawn icons, all in the same round 2px line. */
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

type P = { size?: number };
const Svg = ({ size = 20, children }: P & { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden {...line}>
    {children}
  </svg>
);

export const CloseIcon = (p: P) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
);
export const BackIcon = (p: P) => (
  <Svg {...p}>
    <path d="M14.5 5.5L8 12l6.5 6.5" />
  </Svg>
);
export const DeleteIcon = (p: P) => (
  <Svg {...p}>
    <path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7z" />
    <path d="M12 9.5l5 5M17 9.5l-5 5" />
  </Svg>
);
export const CheckIcon = (p: P) => (
  <Svg {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </Svg>
);
export const SoundIcon = ({ on, ...p }: P & { on: boolean }) => (
  <Svg {...p}>
    <path d="M4 9.5h3l5-4v13l-5-4H4z" />
    {on ? <path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" /> : <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
  </Svg>
);

export const FlameIcon = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="currentColor">
    <path d="M12.5 2.5c.6 3.2-1 5-2.600 6.700C8.300 10.900 7 12.500 7 15a5 5 0 0 0 10 0c0-1.700-.6-3-1.400-4.200-.5 1.200-1.300 1.900-2.300 2.200.9-3.600.5-7.300-.8-10.500z" />
  </svg>
);
export const StarIcon = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="currentColor">
    <path d="M12 3l2.700 5.600 6.100.8-4.500 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z" />
  </svg>
);
export const FlagIcon = ({ size = 20 }: P) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill="currentColor">
    <path d="M6 3a1 1 0 0 1 1 1v.6c3-1.200 5 1.400 9 .2a1 1 0 0 1 1.300 1v7a1 1 0 0 1-.7 1c-4 1.200-6-1.300-9.600-.300V21a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1z" />
  </svg>
);

export const BikeIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="6" cy="16" r="3.5" />
    <circle cx="18" cy="16" r="3.5" />
    <path d="M6 16l4-8h5l3 8M10 8l3 8M9 8H7.500M15 8l-.800-2.500H16.500" />
  </Svg>
);
export const CardsIcon = (p: P) => (
  <Svg {...p}>
    <rect x="4" y="6" width="11" height="14" rx="2" />
    <path d="M8.500 6V5a2 2 0 0 1 2-2H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3" />
  </Svg>
);
export const ChartIcon = (p: P) => (
  <Svg {...p}>
    <path d="M5 20V11M12 20V5M19 20v-6M3 20h18" />
  </Svg>
);
export const RestartIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500" />
    <path d="M4 4.500v4h4" />
  </Svg>
);
export const LockIcon = (p: P) => (
  <Svg {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Svg>
);
