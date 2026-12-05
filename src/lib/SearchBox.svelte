<script lang="ts">
	interface Props {
		search: string;
		filterOpen: boolean;
		tags: string[];
	}

	let { search = $bindable(), filterOpen = $bindable(), tags = $bindable() }: Props = $props();
</script>
<div class="flex flex-col w-full items-center">
    <input placeholder="Search by artist name or tag..." bind:value={search} class="w-full text-center grow border-2 border-white p-1" type="" />
<div class="mt-2 flex w-full grow items-center">
	<button
		title="open/close filter"
		class="h-8 grow rounded-xl bg-neutral-700 hover:bg-neutral-600 cursor-pointer"
		class:hover:bg-neutral-600={!filterOpen}
		class:bg-neutral-700={!filterOpen}
		class:hover:bg-green-600={filterOpen}
		class:bg-green-700={filterOpen}
		onclick={() => (filterOpen = !filterOpen)}
	>
		<i class="fa-solid mt-2 fa-tags"></i><span>Genre Tags</span>
	</button> 
	{#if tags.length > 0}
		<button
			title="clear filter"
			class="mx-2 h-8  rounded-xl bg-neutral-700 hover:bg-red-700 cursor-pointer"
			onclick={() => {
				tags = [];
			}}
	
		>
			<i class="fa-solid fa-tags"></i><span>Clear Tags</span>
		</button>
	{/if}
	
</div>
</div>