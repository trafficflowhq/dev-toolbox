module.exports = {
	extends: [ require.resolve( '@wordpress/stylelint-config' ) ],
	ignoreFiles: [
		'**/vendor/**',
		'**/node_modules/**',
		'**/build/**',
		'**/dist/**',
		'**/*.min.css',
	],
};
