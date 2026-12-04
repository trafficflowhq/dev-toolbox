<?php
/**
 * The WordPress functions the fixture plugin calls, as plain stubs.
 *
 * @package FixturePlugin\Tests
 */

declare( strict_types=1 );

if ( ! function_exists( '__' ) ) {
	function __( $text, $domain = 'default' ) {
		return $text;
	}
}

if ( ! function_exists( 'number_format_i18n' ) ) {
	function number_format_i18n( $number, $decimals = 0 ) {
		return (string) $number;
	}
}
