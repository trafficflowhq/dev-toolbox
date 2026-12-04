<?php

declare( strict_types=1 );

use Brain\Monkey\Functions;

beforeEach(
	function () {
		require_once dirname( __DIR__, 2 ) . '/includes/discount.php';
	}
);

it(
	'applies a percentage discount',
	function () {
		expect( fixture_plugin_discounted_price( 49.9, 10 ) )->toBe( 44.91 );
	}
);

it(
	'keeps the discount between 0 and 100 percent',
	function () {
		expect( fixture_plugin_discounted_price( 20.0, 150 ) )->toBe( 0.0 )
			->and( fixture_plugin_discounted_price( 20.0, -5 ) )->toBe( 20.0 );
	}
);

it(
	'labels the saving',
	function () {
		Functions\when( 'number_format_i18n' )->returnArg();

		expect( fixture_plugin_saving_label( 10 ) )->toBe( 'Save 10 %' );
	}
);
