const esbuild = require('esbuild');
try {
  const result = esbuild.buildSync({
    entryPoints: ['src/main.js'],
    bundle: true,
    format: 'esm',
    target: 'es2020',
    outfile: 'dist/app.js',
    minify: true,
    logLevel: 'warning'
  });
  console.log('BUILD_OK', result.errors.length, result.warnings.length);
} catch (error) {
  console.error('BUILD_FAIL', error.message);
  process.exitCode = 1;
}
