// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://blog.mharith.me',
	integrations: [mdx(), sitemap()],
	markdown: {
		shikiConfig: {
			themes: {
				light: 'github-light',
				dark: 'github-dark',
			},
		},
	},
	fonts: [
		{
			// Body copy. A text-figure serif in the same family as the one
			// Medium uses for article bodies.
			provider: fontProviders.google(),
			name: 'Source Serif 4',
			cssVariable: '--font-serif',
			weights: [400, 600, 700],
			styles: ['normal', 'italic'],
			subsets: ['latin'],
			fallbacks: ['Charter', 'Georgia', 'serif'],
			display: 'swap',
		},
		{
			// Headings and interface chrome. A Franklin Gothic revival, so
			// headlines read as editorial rather than as interface labels.
			provider: fontProviders.google(),
			name: 'Libre Franklin',
			cssVariable: '--font-sans',
			weights: [400, 500, 600, 700, 800],
			subsets: ['latin'],
			fallbacks: ['Helvetica Neue', 'system-ui', 'sans-serif'],
			display: 'swap',
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			weights: [400, 700],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
			display: 'swap',
		},
	],
});
