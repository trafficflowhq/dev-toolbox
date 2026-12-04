import wordpress from '@wordpress/eslint-plugin';
import globals from 'globals';

export const ignores = [
	'**/vendor/**',
	'**/node_modules/**',
	'**/build/**',
	'**/dist/**',
	'**/*.min.js',
];

export const plugin = [
	{ ignores },
	...wordpress.configs.recommended,
	{
		settings: { react: { version: '19.0' } },
	},
	{
		files: [ '**/assets/**/*.js' ],
		languageOptions: {
			sourceType: 'script',
			globals: { ...globals.browser, jQuery: 'readonly', wp: 'readonly' },
		},
	},
	{
		files: [
			'**/*.test.js',
			'**/*.test.mjs',
			'**/tests/**/*.js',
			'**/tests/**/*.mjs',
		],
		languageOptions: {
			sourceType: 'module',
			globals: { ...globals.node },
		},
		rules: {
			'import/no-extraneous-dependencies': 'off',
		},
	},
	{
		files: [ '**/*.config.mjs', '**/*.config.cjs', '**/*.config.js' ],
		languageOptions: { globals: { ...globals.node } },
	},
];

export default plugin;
