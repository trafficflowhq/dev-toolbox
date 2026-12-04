import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire( import.meta.url );

function packageDir( name ) {
	let dir = dirname( require.resolve( name ) );
	while ( dir !== dirname( dir ) ) {
		const file = join( dir, 'package.json' );
		if (
			existsSync( file ) &&
			JSON.parse( readFileSync( file, 'utf8' ) ).name === name
		) {
			return dir;
		}
		dir = dirname( dir );
	}
	throw new Error( `Cannot find the package folder of ${ name }.` );
}

export async function run( name, command = name ) {
	const dir = packageDir( name );
	const { bin } = JSON.parse(
		readFileSync( join( dir, 'package.json' ), 'utf8' )
	);
	const entry = typeof bin === 'string' ? bin : bin[ command ];
	await import( pathToFileURL( join( dir, entry ) ).href );
}
