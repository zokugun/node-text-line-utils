import path from 'path';
import fse from '@zokugun/fs-extra-plus/async';
import { expect, it } from 'vitest';
import { detectEOL } from '../src/index.js';

const ROOT = path.resolve('.', 'test', 'fixtures');

it('cr', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'eol_cr.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(detectEOL(data.value!)).to.eql('cr');
}); // }}}

it('crlf', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'eol_crlf.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(detectEOL(data.value!)).to.eql('crlf');
}); // }}}

it('lf', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'eol_lf.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(detectEOL(data.value!)).to.eql('lf');
}); // }}}
