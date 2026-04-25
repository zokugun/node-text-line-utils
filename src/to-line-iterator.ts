import { CharCode } from './utils/char-code.js';

export function * toLineIterator(text: string): IterableIterator<string> {
	const length = text.length;

	let lineStart = 0;

	for(let i = 0; i < length; i++) {
		const ch = text.codePointAt(i);

		if(ch === CharCode.LF) {
			yield text.slice(lineStart, i);

			lineStart = i + 1;
		}
		else if(ch === CharCode.CR) {
			yield text.slice(lineStart, i);

			if(i + 1 < length && text.codePointAt(i + 1) === CharCode.LF) {
				i += 1;
			}

			lineStart = i + 1;
		}
	}

	if(lineStart <= length) {
		yield text.slice(lineStart, length);
	}
}
