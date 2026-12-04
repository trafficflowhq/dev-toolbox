import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

function packageDir( name ) {
	let dir = dirname( fileURLToPath( import.meta.url ) );
	while ( dir !== dirname( dir ) ) {
		const candidate = join( dir, 'node_modules', name );
		if ( existsSync( join( candidate, 'package.json' ) ) ) {
			return candidate;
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
