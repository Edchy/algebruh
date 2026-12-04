// Every icon in the app comes from the Lucide icon library, under our own names.
import { Bike, ChartColumn, Check, ChevronLeft, Delete, Flag, Flame, Lock, MessageCircleQuestion, RotateCcw, Star, Volume2, VolumeX, WalletCards, X } from 'lucide-react';

type P = { size?: number };
const line = { strokeWidth: 2.25, 'aria-hidden': true } as const;

export const CloseIcon = ({ size = 22 }: P) => <X size={size} {...line} />;
export const BackIcon = ({ size = 22 }: P) => <ChevronLeft size={size} {...line} />;
export const DeleteIcon = ({ size = 24 }: P) => <Delete size={size} {...line} />;
export const CheckIcon = ({ size = 20 }: P) => <Check size={size} strokeWidth={3} aria-hidden />;
export const SoundIcon = ({ on, size = 20 }: P & { on: boolean }) => (on ? <Volume2 size={size} {...line} /> : <VolumeX size={size} {...line} />);
export const FlameIcon = ({ size = 20 }: P) => <Flame size={size} fill="currentColor" {...line} />;
export const StarIcon = ({ size = 20 }: P) => <Star size={size} fill="currentColor" {...line} />;
export const FlagIcon = ({ size = 20 }: P) => <Flag size={size} fill="currentColor" {...line} />;
export const BikeIcon = ({ size = 20 }: P) => <Bike size={size} {...line} />;
export const CardsIcon = ({ size = 20 }: P) => <WalletCards size={size} {...line} />;
export const StatsIcon = ({ size = 20 }: P) => <ChartColumn size={size} {...line} />;
export const RestartIcon = ({ size = 20 }: P) => <RotateCcw size={size} {...line} />;
export const LockIcon = ({ size = 20 }: P) => <Lock size={size} {...line} />;
export const AskIcon = ({ size = 20 }: P) => <MessageCircleQuestion size={size} {...line} />;
