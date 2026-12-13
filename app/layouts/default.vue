<template>
	<div @contextmenu.prevent>
		<SiteNavbar />

		<UContainer v-if="showPage" class="p-2" @contextmenu.prevent>
			<h2 class="mx-auto text-4xl w-max">
				{{ route.name }}
			</h2>
			<div class="pt-4">
				<slot />
			</div>
		</UContainer>
		<SiteSettingsLink v-else />
	</div>
</template>

<script setup lang="ts">
const route = useRoute()
const settings = useSettingsStore()

const showPage = computed(() => settings.isBasePathSet() || route.name?.toString().toLowerCase() === 'settings')
</script>
