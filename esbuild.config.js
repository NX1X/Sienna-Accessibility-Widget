const esbuild = require('esbuild');
const fs = require('fs');
const { minifyHtml } = require('./scripts/minify-html');

const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
// The MIT license asks for its full text in every copy. Many sites host only
// the script file, so the text is in the file itself. Straight quotes keep the
// comment ASCII.
const mitLicense = fs.readFileSync('./LICENSE-MIT', 'utf8')
  .trim()
  .replace(/[\u201c\u201d]/g, '"')
  .split(/\r?\n/)
  .map((line) => ` * ${line}`.trimEnd())
  .join('\n');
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
 * Sienna Accessibility Widget v${packageJson.version} (NX1X fork)
 * Home Page: ${packageJson.homepage}
 * License: ${packageJson.license}
 *
 * Changes: Copyright 2026 NX1X, Apache License 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Original work, MIT License:
${mitLicense}
 */`
  }
};

// Build targets
const targets = {
  esm: { format: 'esm', outfile: 'dist/sienna-accessibility.esm.js' },
  cjs: { format: 'cjs', outfile: 'dist/sienna-accessibility.cjs.js' },
  umd: { format: 'iife', outfile: 'dist/sienna.js', globalName: 'SiennaAccessibility' }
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
    // The widget loads the font from "fonts/" next to its own file.
    fs.cpSync('./fonts', './dist/fonts', { recursive: true });
    console.log(`✅ Build complete: ${buildTarget.outfile}`);
  }
}

build().catch(() => process.exit(1));
