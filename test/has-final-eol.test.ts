import path from 'path';
import fse from '@zokugun/fs-extra-plus/async';
import { expect, it } from 'vitest';
import { hasFinalEOL } from '../src/index.js';

const ROOT = path.resolve('.', 'test', 'fixtures');

it('yes', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'indent_tab.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(hasFinalEOL(data.value!)).to.eql(true);
}); // }}}

it('no', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'final_eol_no.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(hasFinalEOL(data.value!)).to.eql(false);
}); // }}}
