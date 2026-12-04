<?php
/**
 * Bootstrap for unit tests that run without WordPress.
 *
 * @package TrafficFlow\DevToolbox
 */

declare( strict_types=1 );

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', sys_get_temp_dir() . '/wordpress/' );
}
