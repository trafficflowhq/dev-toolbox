<?php
/**
 * Discount maths.
 *
 * @package FixturePlugin
 */

declare( strict_types=1 );

defined( 'ABSPATH' ) || exit;

/**
 * Price after a percentage discount, rounded to two decimals.
 *
 * @param float $price   Regular price.
 * @param float $percent Discount in percent, 0 to 100.
 * @return float
 */
function fixture_plugin_discounted_price( float $price, float $percent ): float {
	$percent = max( 0.0, min( 100.0, $percent ) );

	return round( $price * ( 100 - $percent ) / 100, 2 );
}

/**
 * Label for the saving, for example «Save 10 %».
 *
 * @param float $percent Discount in percent.
 * @return string
 */
function fixture_plugin_saving_label( float $percent ): string {
	/* translators: %s: discount in percent */
	return sprintf( __( 'Save %s %%', 'fixture-plugin' ), number_format_i18n( $percent ) );
}
