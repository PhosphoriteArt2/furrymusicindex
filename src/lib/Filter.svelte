<script lang="ts">
	interface Props {
		tags: string[];
		allTags: string[];
	}

	let { tags = $bindable(), allTags }: Props = $props();
</script>

<div class="flex flex-wrap justify-center">
	{#each allTags as tag (tag)}
		<button
			class="m-0.5 rounded-full px-2 py-1 text-sm"
			class:bg-neutral-700={!tags.includes(tag)}
			class:bg-green-700={tags.includes(tag)}
			onclick={() => {
				let without = tags.filter((t) => t !== tag);
				if (without.length === tags.length) {
					tags = [...tags, tag];
				} else {
					tags = without;
				}
			}}
		>
			{tag}
		</button>
	{/each}
</div>
