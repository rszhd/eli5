import { WORDS_PER_MINUTE } from '../consts';

/**
 * Estimate reading time from raw Markdown.
 *
 * Code blocks are skipped: people scan them, they do not read them at prose
 * speed, and counting them makes a short article claim twelve minutes.
 */
export function readingTime(markdown: string): number {
	const prose = markdown
		.replace(/^---\n[\s\S]*?\n---/, '') // frontmatter
		.replace(/```[\s\S]*?```/g, '') // fenced code
		.replace(/`[^`]*`/g, '') // inline code
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // links and images
		.replace(/<[^>]+>/g, ' '); // html and jsx tags

	const words = prose.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
