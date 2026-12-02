import { SoundContext, SoundContextType } from "@/contexts/SoundContext";
import { useContext } from "react";

export const useSound = (): SoundContextType => {
	const context = useContext(SoundContext);
	if (!context) throw new Error("useSound must be used inside SoundProvider");
	return context;
}
