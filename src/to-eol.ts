import { EOL } from 'node:os';
import { type EOLStyle } from './types.js';

type EOLString = '\n' | '\r' | '\r\n';

export function toEOL(eol?: EOLStyle): EOLString {
	if(!eol) {
		return EOL as EOLString;
	}
	else if(eol === 'lf') {
		return '\n';
	}
	else if(eol === 'crlf') {
		return '\r\n';
	}
	else if(eol === 'cr') {
		return '\r';
	}
	else {
		return EOL as EOLString;
	}
}
