export type EOLStyle = 'cr' | 'crlf' | 'lf' | 'mixed' | 'none';

export type EOLCounts = {
	style: EOLStyle;
	cr: number;
	crlf: number;
	lf: number;
};

export type Indent = {
	style: 'mixed' | 'none' | 'space' | 'tab';
	size: number;
};

export type IndentCounts = {
	histogram: Record<number, number>;
	mixeds: number;
	spaces: number;
	tabs: number;
	totals: number;
};
