<script lang="ts">
	import type { Snippet } from 'svelte';

	// A slow idle bob, the same one the homepage team cards use. `phase` (seconds) offsets
	// each instance so neighbours never move in step; `rise` is how far it lifts (px).
	let {
		phase = 0,
		rise = 8,
		period = 5.2,
		class: className = '',
		children
	}: {
		phase?: number;
		rise?: number;
		period?: number;
		class?: string;
		children: Snippet;
	} = $props();
</script>

<div
	class="drift-float {className}"
	style:animation-delay="{-phase}s"
	style:animation-duration="{period}s"
	style:--rise="{-rise}px"
>
	{@render children()}
</div>

<style>
	.drift-float {
		animation: drift-float 5.2s ease-in-out infinite alternate;
	}
	@keyframes drift-float {
		from {
			translate: 0 0;
		}
		to {
			translate: 0 var(--rise);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.drift-float {
			animation: none;
		}
	}
</style>
