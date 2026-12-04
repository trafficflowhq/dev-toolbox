import { describe, expect, it } from 'vitest';
import { formatPercent } from '../assets/js/format.mjs';

describe( 'formatPercent', () => {
	it( 'rounds and adds the sign', () => {
		expect( formatPercent( 9.6 ) ).toBe( '10 %' );
	} );
} );
