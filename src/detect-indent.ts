import { toLineIterator } from './to-line-iterator.js';
import { type Indent, type IndentCounts } from './types.js';
import { gcd } from './utils/gcd.js';

const FIRST_REGEX = /(?<=^|\r|\n)([ \t]+)/;
const INDENT_REGEX = /^(?:(\t+)|( +))([ \t]*)/;
const LAST_REGEX = /([ \t]+)(?=$|\r|\n)/;

function detectIndent(text: string, options: { mode: 'counts'; sampleLines?: number }): IndentCounts;
function detectIndent(text: string, options?: { mode?: 'first' | 'gcd' | 'last'; sampleLines?: number }): Indent;
function detectIndent(text: string, options: { mode?: 'counts' | 'first' | 'gcd' | 'last'; sampleLines?: number } = {}): Indent | IndentCounts {
	const mode = options.mode ?? 'gcd';
	const sampleLines = options.sampleLines ?? Number.POSITIVE_INFINITY;

	if(mode === 'first' || mode === 'last') {
		const match = (mode === 'first' ? FIRST_REGEX : LAST_REGEX).exec(text);

		if(!match) {
			return { style: 'none', size: 0 };
		}

		const leading = match[1];
		const hasTab = leading.includes('\t');
		const hasSpace = leading.includes(' ');

		if(hasTab) {
			if(hasSpace) {
				return { style: 'mixed', size: leading.length };
			}
			else {
				return { style: 'tab', size: 1 };
			}
		}
		else {
			return { style: 'space', size: leading.length };
		}
	}

	const indentations = new Set<number>();
	let mixeds = 0;
	let spaces = 0;
	let tabs = 0;
	let totals = 0;

	for(const line of toLineIterator(text)) {
		const match = INDENT_REGEX.exec(line);

		if(match) {
			if(match[3]) {
				mixeds += 1;
			}
			else if(match[2]) {
				spaces += 1;

				indentations.add(match[2].length);
			}
			else {
				tabs += 1;
			}

			totals += 1;

			if(totals >= sampleLines) {
				break;
			}
		}
	}

	if(mode === 'counts') {
		const histogram: Record<number, number> = {};

		for(const count of indentations) {
			histogram[count] = (histogram[count] ?? 0) + 1;
		}

		return {
			histogram,
			mixeds,
			spaces,
			tabs,
			totals,
		};
	}

	if(totals === 0) {
		return {
			style: 'none',
			size: 0,
		};
	}

	const kinds = (mixeds > 0 ? 1 : 0) + (spaces > 0 ? 1 : 0) + (tabs > 0 ? 1 : 0);

	if(kinds > 1 || mixeds > 0) {
		return {
			style: 'mixed',
			size: 0,
		};
	}

	if(tabs > 0) {
		return {
			style: 'tab',
			size: 1,
		};
	}

	const sorted = [...indentations].sort((a, b) => a - b);

	const diffs: number[] = [];
	for(let i = 1; i < sorted.length; i++) {
		const d = sorted[i] - sorted[i - 1];
		if(d > 0) {
			diffs.push(d);
		}
	}

	let size = sorted[0];

	if(diffs.length > 0) {
		size = diffs.shift()!;

		for(const value of diffs) {
			size = gcd(size, value);
		}
	}

	if(!size || size === 0) {
		size = sorted[0];
	}

	return {
		style: 'space',
		size,
	};
}

export { detectIndent };
