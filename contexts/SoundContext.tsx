import { createContext } from "react";

export interface SoundContextType {
	sfxEnabled: boolean;
	setSfxEnabled: (enabled: boolean) => void;
	playClick: () => void;
}

export const SoundContext = createContext<SoundContextType | undefined>(undefined);
