import path from 'path';
import fse from '@zokugun/fs-extra-plus/async';
import { expect, it } from 'vitest';
import { detectIndent } from '../src/index.js';

const ROOT = path.resolve('.', 'test', 'fixtures');

it('space2', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'indent_space2.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(detectIndent(data.value!)).to.eql({ size: 2, style: 'space' });
}); // }}}

it('space4', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'indent_space4.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(detectIndent(data.value!)).to.eql({ size: 4, style: 'space' });
}); // }}}

it('tab', async () => { // {{{
	const data = await fse.readFile(path.join(ROOT, 'indent_tab.json'), 'utf8');
	expect(data.fails).to.be.false;

	expect(detectIndent(data.value!)).to.eql({ size: 1, style: 'tab' });
}); // }}}
