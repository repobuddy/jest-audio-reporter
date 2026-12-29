export interface Store {
	devel: boolean
	startAudio?: any
	completeAudio?: any
	lastPassingTestCount: number | null
	reset(): void
}

export const store: Store = {
	devel: false,
	lastPassingTestCount: null,
	reset() {
		store.completeAudio = undefined
		store.lastPassingTestCount = null
		store.startAudio = undefined
	}
}
