// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
	output: 'server',
	adapter: node({ mode: 'standalone' }),
	redirects: { '/progetti/filo/': { status: 301, destination: '/progetti/360-drone/' } },
	devToolbar: { enabled: false },
});
