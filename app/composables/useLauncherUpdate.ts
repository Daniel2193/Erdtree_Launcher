import type { DownloadEvent, Update } from '@tauri-apps/plugin-updater'
import { relaunch } from '@tauri-apps/plugin-process'
import { check } from '@tauri-apps/plugin-updater'

export function useLauncherUpdate() {
	const update = ref<Update | null>(null)
	const updateAvailable = computed(() => !!update.value)
	async function tryUpdate(progressHandler: (event: DownloadEvent) => void = () => {}, ignoreSetting?: boolean) {
		const settings = useSettingsStore()
		try {
			update.value = await check()
			if (update.value) {
				console.log(`Update available: ${update.value.version} released ${update.value.date}`)
				if (ignoreSetting || settings.enableAutoUpdates) {
					await update.value.downloadAndInstall(progressHandler)
					await relaunch()
					return 0
				}
				return 1
			}
			return 2
		}
		catch (e) {
			console.error('Launcher Update process failed: ', e)
			return -1
		}
	}
	void tryUpdate()

	return { updateAvailable, tryUpdate }
}
