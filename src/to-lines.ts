const LINE_SEPARATOR_REGEX = /\r\n|\r|\n/;

export function toLines(text: string): string[] {
	return text.split(LINE_SEPARATOR_REGEX);
}
