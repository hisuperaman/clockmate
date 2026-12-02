import { PropsWithChildren, useCallback, useEffect, useState } from "react";
import { setAudioModeAsync, useAudioPlayer } from "expo-audio";
import { SoundContext } from "./SoundContext";

const clickSound = require("@/assets/sounds/click.wav");

export const SoundProvider = ({ children }: PropsWithChildren) => {
	const [sfxEnabled, setSfxEnabled] = useState(true);
	const clickPlayer = useAudioPlayer(clickSound);

	useEffect(() => {
		// Without this, Android grabs audio focus on every click and pauses the user's music.
		setAudioModeAsync({ interruptionMode: "mixWithOthers" }).catch((error) =>
			console.warn("Failed to set audio mode", error)
		);
	}, []);

	const playClick = useCallback(() => {
		if (!sfxEnabled) return;
		clickPlayer.seekTo(0);
		clickPlayer.play();
	}, [sfxEnabled, clickPlayer]);

	return (
		<SoundContext.Provider value={{ sfxEnabled, setSfxEnabled, playClick }}>
			{children}
		</SoundContext.Provider>
	);
};
