import type { MusicEntry } from '#lib';
import type { PageServerLoad } from './$types';
import fs from 'node:fs/promises';
import yaml from 'yaml';

export const load: PageServerLoad = async (): Promise<{
	music: MusicEntry[];
	allTags: string[];
}> => {
	const info = await fs.readFile('MUSIC.yaml', { encoding: 'utf-8' });
	const music = yaml.parse(info) as MusicEntry[];
	return { music, allTags: [...new Set(music.flatMap((m) => m.tags))].toSorted() };
};
