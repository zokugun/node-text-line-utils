import { type EOLCounts, type EOLStyle } from './types.js';
import { CharCode } from './utils/char-code.js';

const FIRST_REGEX = /^[^\r\n]*(\r\n|\n|\r)/;
const LAST_REGEX = /(\r\n|\n|\r)[^\r\n]*$/;

function detectEOL(text: string, options: { mode: 'counts'; sampleLines?: number }): EOLCounts;
function detectEOL(text: string, options?: { mode?: 'majority' | 'first' | 'last'; sampleLines?: number }): EOLStyle;
function detectEOL(text: string, options: { mode?: 'majority' | 'first' | 'last' | 'counts'; sampleLines?: number } = {}): EOLCounts | EOLStyle {
	const mode = options.mode ?? 'majority';
	const sampleLines = options.sampleLines ?? Number.POSITIVE_INFINITY;

	if(mode === 'first' || mode === 'last') {
		const match = (mode === 'first' ? FIRST_REGEX : LAST_REGEX).exec(text);

		if(!match) {
			return 'none';
		}

		if(match[1].length === 2) {
			return 'crlf';
		}
		else {
			return match[1] === '\n' ? 'lf' : 'cr';
		}
	}

	let crlf = 0;
	let cr = 0;
	let lf = 0;

	const length = text.length;
	let sampled = 0;

	for(let i = 0; i < length; i++) {
		const ch = text.codePointAt(i);
		if(ch === CharCode.LF) {
			lf += 1;
			sampled += 1;

			if(sampled >= sampleLines) {
				break;
			}
		}
		else if(ch === CharCode.CR) {
			if(i + 1 < length && text.codePointAt(i + 1) === CharCode.LF) {
				crlf += 1;
				i += 1;
			}
			else {
				cr += 1;
			}

			sampled += 1;

			if(sampled >= sampleLines) {
				break;
			}
		}
	}

	if(mode === 'counts') {
		const kinds = (cr > 0 ? 1 : 0) + (crlf > 0 ? 1 : 0) + (lf > 0 ? 1 : 0);

		let style: EOLStyle = 'none';

		if(kinds === 0) {
			style = 'none';
		}
		else if(kinds > 1) {
			style = 'mixed';
		}
		else if(cr > 0) {
			style = 'cr';
		}
		else if(crlf > 0) {
			style = 'crlf';
		}
		else {
			style = 'lf';
		}

		return { style, cr, crlf, lf };
	}

	if(lf >= crlf) {
		return lf >= cr ? 'lf' : 'cr';
	}
	else if(crlf >= cr) {
		return 'crlf';
	}
	else {
		return lf >= cr ? 'lf' : 'cr';
	}
}

export { detectEOL };
