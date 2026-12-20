declare global {
	interface Window {
		hezTrack?: { track: (name: string) => Promise<void> };
	}
}

export function trackEvent(name: string) {
	void window.hezTrack?.track(name);
}
