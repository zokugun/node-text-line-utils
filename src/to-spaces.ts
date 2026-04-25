import { type Indent } from './types.js';

export function toSpaces(indent?: Indent): number | '\t' {
	return indent?.style === 'space' ? indent.size : '\t';
}
