<script lang="ts">
	import logo_png from '#lib/assets/header.png';
	import logo_smol_png from '#lib/assets/header-smol.png';
	import logo_webp from '#lib/assets/header.webp';
	import logo_smol_webp from '#lib/assets/header-smol.webp';
	import logo_avif from '#lib/assets/header.avif';
	import logo_smol_avif from '#lib/assets/header-smol.avif';
	import type { Action } from 'svelte/action';

	const parallax: Action<HTMLDivElement> = (inp: HTMLDivElement) => {
		const act = () => {
			inp.style.transform = `translate3d(0, ${Math.min(window.scrollY / 2, 340 / 2)}px, 0)`;
		};
		window.addEventListener('scroll', act);
		return {
			destroy: () => {
				window.removeEventListener('scroll', act);
			}
		};
	};
</script>

<div class="pointer-events-none -z-10 h-[200px] w-full md:h-[340px]" use:parallax>
	<picture>
		<source type="image/avif" srcset="{logo_smol_avif} 750w {logo_avif} 2000w" />
		<source type="image/webp" srcset="{logo_smol_webp} 750w {logo_webp} 2000w" />
		<source type="image/png" srcset="{logo_smol_png} 750w {logo_png} 2000w" />
		<img
			src={logo_webp}
			class="h-full w-full object-cover object-center"
			alt="FURRY MUSIC INDEX (created by one person with ADHD that will probably struggle to maintain it well)"
		/>
	</picture>
</div>
