<template>
	<button :class="['btn-com','btn', appearance]" @click="$emit('click')">
		<slot />
	</button>
</template>

<script>
	export default {
		props: {
			appearance: { type: String, default: "primary" },
		},
		emits: ["click"],
	};
</script>
