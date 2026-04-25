[@zokugun/text-line-utils](https://github.com/zokugun/node-text-line-utils)
==========================================================

[![MIT licensed](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![NPM Version](https://img.shields.io/npm/v/@zokugun/text-line-utils.svg?colorB=green)](https://www.npmjs.com/package/@zokugun/text-line-utils)
[![Donation](https://img.shields.io/badge/donate-ko--fi-green)](https://ko-fi.com/daiyam)
[![Donation](https://img.shields.io/badge/donate-liberapay-green)](https://liberapay.com/daiyam/donate)
[![Donation](https://img.shields.io/badge/donate-paypal-green)](https://paypal.me/daiyam99)

Small helpers for analyzing text lines (detect EOL or indentation) and more (iterate lines). Works in both ESM and CommonJS environments.

Install
-------

With npm:

```bash
npm add @zokugun/text-line-utils
```

Quick Start
-----------

```js
import { detectEOL, detectIndent, toLines } from '@zokugun/text-line-utils'

const text = '  a\n  b\n'
console.log(detectEOL(text))
console.log(detectIndent(text))
console.log(toLines(text))
```

API reference
-------------

### detectEOL

Analyze and detect the predominant End-Of-Line character used in the input text

```typescript
type EOLStyle = 'cr' | 'crlf' | 'lf' | 'mixed' | 'none';
type EOLCounts = {
	style: EOLStyle,
	cr: number;
	crlf: number;
	lf: number;
};

function detectEOL(text: string, options?: { mode?: 'majority' | 'first' | 'last'; sampleLines?: number; }): EOLStyle;
function detectEOL(text: string, options: { mode: 'counts'; sampleLines?: number; }): EOLCounts;
```

### detectIndent

Analyze and detect the predominant indentation used in the input text

```typescript
type Indent = {
	style: 'mixed' | 'none' | 'space' | 'tab';
	size: number;
};
type IndentCounts = {
	histogram: Record<number, number>;
	mixeds: number;
	spaces: number;
	tabs: number;
	totals: number;
};


function detectIndent(text: string, options: { mode: 'counts'; sampleLines?: number; }): IndentCounts;
function detectIndent(text: string, options?: { mode?: 'first' | 'gcd' | 'last'; sampleLines?: number; }): Indent;
```

### more utilities

- `hasFinalEOL(text: string): boolean`: `true` when `text` ends with any EOL sequence.
- `toEOL(eol?: EOLStyle): '\n' | '\r\n' | '\r'`: convert the `EOLStyle` to a EOL character.
- `toLines(text: string): string[]`: split `text` into an array of lines (EOL removed).
- `toLineIterator(text: string): IterableIterator<string>`: iterate over lines lazily (useful for large inputs).
- `toSpaces(indent?: Indent): number | '\t'`: convert the `Indent` as the `spaces` parameter of the `JSON.stringify` function.

Donations
---------

Support this project by becoming a financial contributor.

<table>
    <tr>
        <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_kofi.png" alt="Ko-fi" width="80px" height="80px"></td>
        <td><a href="https://ko-fi.com/daiyam" target="_blank">ko-fi.com/daiyam</a></td>
    </tr>
    <tr>
        <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_liberapay.png" alt="Liberapay" width="80px" height="80px"></td>
        <td><a href="https://liberapay.com/daiyam/donate" target="_blank">liberapay.com/daiyam/donate</a></td>
    </tr>
    <tr>
        <td><img src="https://raw.githubusercontent.com/daiyam/assets/master/icons/256/funding_paypal.png" alt="PayPal" width="80px" height="80px"></td>
        <td><a href="https://paypal.me/daiyam99" target="_blank">paypal.me/daiyam99</a></td>
    </tr>
</table>

License
-------

Copyright © 2026-present Baptiste Augrain

Licensed under the [MIT license](https://opensource.org/licenses/MIT).
