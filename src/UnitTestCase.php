<?php
/**
 * Base class for unit tests that run without WordPress.
 *
 * @package TrafficFlow\DevToolbox
 */

declare( strict_types=1 );

namespace TrafficFlow\DevToolbox;

use Brain\Monkey;
use PHPUnit\Framework\TestCase;

/**
 * Sets up Brain Monkey before each test and tears it down after it.
 */
abstract class UnitTestCase extends TestCase {

	/**
	 * Start Brain Monkey and stub the WordPress functions most plugins call.
	 *
	 * @return void
	 */
	protected function setUp(): void {
		parent::setUp();
		Monkey\setUp();
		Monkey\Functions\stubTranslationFunctions();
		Monkey\Functions\stubEscapeFunctions();
	}

	/**
	 * Stop Brain Monkey.
	 *
	 * @return void
	 */
	protected function tearDown(): void {
		Monkey\tearDown();
		parent::tearDown();
	}
}
