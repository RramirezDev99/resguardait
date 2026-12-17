// @ts-check
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';

/** Placeholder in public/_headers that this step replaces. */
const TOKEN = '__SCRIPT_HASHES__';

/**
 * Completes the Content-Security-Policy of public/_headers after each build.
 *
 * The policy lets a page run only the site's own script files plus the small
 * scripts written inside the page itself. Those inline scripts are allowed by
 * their SHA-256 hash, and a hash changes whenever the script does, so the list
 * cannot be kept by hand: this step reads every built page, hashes its inline
 * scripts and writes the list where the placeholder is.
 *
 * The build fails if the placeholder is missing, because a policy without the
 * hashes would silently switch off the scripts of the site.
 *
 * @returns {import('astro').AstroIntegration}
 */
export default function scriptHashes() {
	return {
		name: 'script-hashes',
		hooks: {
			'astro:build:done': async ({ dir, logger }) => {
				/** @type {Set<string>} */
				const hashes = new Set();
				// Includes the pages copied from public/, such as /animacion/.
				const files = (await readdir(dir, { recursive: true })).filter((file) => file.endsWith('.html'));
				for (const file of files) {
					const html = await readFile(new URL(file, dir), 'utf8');
					for (const [, attributes = '', code = ''] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
						// Files are covered by 'self'; data blocks (JSON-LD) are not executed.
						if (/\bsrc\s*=/.test(attributes) || !code.trim()) continue;
						const type = /\btype\s*=\s*["']?([^"'\s>]+)/.exec(attributes)?.[1];
						if (type && type !== 'module' && type !== 'text/javascript') continue;
						hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
					}
				}

				const headersFile = new URL('_headers', dir);
				const list = [...hashes].sort().join(' ');
				let filled = 0;
				// Comment lines are left as they are: one of them explains the placeholder.
				const lines = (await readFile(headersFile, 'utf8')).split('\n').map((line) => {
					if (line.trimStart().startsWith('#') || !line.includes(TOKEN)) return line;
					filled += 1;
					return line.replaceAll(TOKEN, list);
				});
				if (filled === 0) {
					throw new Error(`public/_headers has no ${TOKEN} placeholder: the Content-Security-Policy cannot be completed.`);
				}
				await writeFile(headersFile, lines.join('\n'));
				logger.info(`${hashes.size} inline script hash(es) written to the Content-Security-Policy`);
			},
		},
	};
}
