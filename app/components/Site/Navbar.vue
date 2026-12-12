<template>
	<!-- eslint-disable-next-line vue/valid-v-on -->
	<UHeader @contextmenu.right>
		<template #title>
			<GameLaunchBtn />
		</template>
		<UNavigationMenu
			:items="all" variant="link" :ui="{
				viewportWrapper: 'w-2xl absolute-center-h',
				list: 'gap-x-3'
			}"
		/>
		<template #right>
			<UTooltip :text="tooltip" />
			<UBadge variant="subtle" :color="versionColor" class="mx-2">
				v{{ version }}
			</UBadge>
			<USelect
				:items="items" size="lg" class="w-64" :model-value="currentValue"
				@update:model-value="handleSelection"
			/>
		</template>
	</UHeader>
</template>

<script lang="ts" setup>
import type { GameType, SelectItem } from '~/types/main.types'

const settings = useSettingsStore()
const routes = useRouter().getRoutes()

const launcher = useLauncherUpdate()
const versionColor = ref<'success' | 'warning' | undefined>('success')
const tooltip = computed(() => launcher.updateAvailable.value ? 'Update available' : '')

const currentValue = computed(() => `${settings.currentGame}#${settings.currentInstallIndex}`)
const items = computed<SelectItem[]>(() => {
	const selectItems: SelectItem[] = []
	for (const [game, label] of Object.entries(GAME_LABELS)) {
		selectItems.push({ value: `${game}#-1`, label })
		let counter = 0
		for (const install of Object.values(settings.additionalInstalls[game as GameType])) {
			selectItems.push({ value: `${game}#${counter}`, label: `${label} (${install.version})` })
			counter++
		}
	}
	return selectItems
})

function handleSelection(value: string) {
	const [game, idx] = value.split('#')
	settings.currentGame = game as GameType
	settings.currentInstallIndex = Number.parseInt(idx ?? '-1')
}

const all = routes.toSorted((a, b) => (a.meta.position as number | undefined ?? -1) - (b.meta.position as number | undefined ?? -1)).map(r => ({ label: r.name as string, icon: r.meta.icon as string, to: r.path }))

const version = await useTauriAppGetVersion()
</script>
