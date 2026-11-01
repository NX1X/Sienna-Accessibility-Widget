const esbuild = require('esbuild');
const fs = require('fs');
const { minifyHtml } = require('./scripts/minify-html');

const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
const isWatch = process.argv.includes('--watch');
const isMinify = process.argv.includes('--minify');

const targetArg = process.argv.find(arg => arg.startsWith('--target='));
const targetFormat = targetArg ? targetArg.split('=')[1] : 'umd';

const baseConfig = {
  entryPoints: ['./src/entry.ts'],
  bundle: true,
  // Keep in step with "target" in tsconfig.json. ES2020 is the syntax the
  // source already uses (optional chaining, ??), so esbuild lowers nothing.
  target: 'es2020',
  minify: isMinify,
  // No source map for the minified release bundle: no map is published, so
  // a sourceMappingURL comment would point at nothing. Watch builds keep it.
  sourcemap: !isMinify,
  alias: { '@': './src' },
  loader: { '.html': 'text', '.svg': 'text' },
  plugins: [
    {
      name: "CSSMinifyPlugin",
      setup(build) {
        build.onLoad({ filter: /\.css$/ }, async (args) => {
          const file = fs.readFileSync(args.path, 'utf8');
          const css = await esbuild.transform(file, { loader: "css", minify: true });
          return { loader: "text", contents: css.code };
        });
      }
    },
    {
      name: "HTMLMinifyPlugin",
      setup(build) {
        build.onLoad({ filter: /\.(html|svg)$/ }, async (args) => {
          const file = fs.readFileSync(args.path, 'utf8');
          const html = minifyHtml(file);
          return { loader: "text", contents: html };
        });
      }
    }
  ],
  banner: {
    js: `/*!
 * Sienna Accessibility Widget v${packageJson.version}
 * (c) ${new Date().getFullYear()} ${packageJson.author}
 * License: ${packageJson.license}
 * Home Page: ${packageJson.homepage}
 */`
  }
};

// Build targets
const targets = {
  esm: { format: 'esm', outfile: 'dist/sienna-accessibility.esm.js' },
  cjs: { format: 'cjs', outfile: 'dist/sienna-accessibility.cjs.js' },
  umd: { format: 'iife', outfile: 'dist/sienna-accessibility.umd.js', globalName: 'SiennaAccessibility' }
};

const buildTarget = targets[targetFormat];

async function build() {
  if (isWatch) {
    const ctx = await esbuild.context({ ...baseConfig, ...buildTarget });
    await ctx.watch();
    console.log(`⚡ Watching ${buildTarget.outfile}...`);
  } else {
    console.log('🏗️  Building all formats...');
    await Promise.all(Object.values(targets).map(target =>
      esbuild.build({ ...baseConfig, ...target })
    ));
    console.log(`✅ Build complete: ${buildTarget.outfile}`);
  }
}

build().catch(() => process.exit(1));
