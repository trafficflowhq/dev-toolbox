( function () {
	const button = document.querySelector( '.fixture-plugin-toggle' );
	if ( ! button ) {
		return;
	}
	button.addEventListener( 'click', () => {
		button.setAttribute(
			'aria-expanded',
			String( button.getAttribute( 'aria-expanded' ) !== 'true' )
		);
	} );
} )();
