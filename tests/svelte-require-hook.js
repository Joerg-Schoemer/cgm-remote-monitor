'use strict';

/*
 * svelte-require-hook.js
 *
 * Makes the Mocha/jsdom suites able to require() Svelte 5 report views
 * (`.svelte` files) exactly like the webpack build does. Compiled components
 * normally come out of svelte-loader during the bundle build; here the same
 * compiler output is transformed from ESM to CommonJS, cached next to
 * node_modules, and exposed with lib/report/svelte-mount already remapped to
 * tests/svelte-mount.js so plug-in html() functions mount in jsdom too.
 *
 * Called from tests/hooks.js (see `--require ./tests/hooks.js` in package.json).
 */

var Module = require('module');
var fs = require('fs');
var path = require('path');
var crypto = require('crypto');
var compiler = require('svelte/compiler');

// Svelte's client output is ESM. Rewrite the few import/export forms it emits
// into CommonJS so `require()` can load it.
var IDENT = '[A-Za-z_$][\\w$]*';
function toCommonJS (code) {
  code = code.replace(/^import '([^']+)';/gm, "require('$1');");
  code = code.replace(new RegExp('^import \\* as (' + IDENT + ') from \'([^\']+)\';', 'gm'), "const $1 = require('$2');");
  code = code.replace(new RegExp('^export default function (' + IDENT + ')?', 'm'), 'module.exports = function');
  return code;
}

function compileAndCache (module, filename) {
  var source = fs.readFileSync(filename, 'utf8');
  var out = compiler.compile(source, { generate: 'client', css: 'injected' });

  var svelteRoot = path.dirname(require.resolve('svelte/package.json'));
  var cacheDir = path.join(path.dirname(svelteRoot), '.cache', 'ns-svelte-test');
  fs.mkdirSync(cacheDir, { recursive: true });
  var tmp = path.join(cacheDir, crypto.createHash('md5').update(filename).digest('hex') + '.cjs');
  fs.writeFileSync(tmp, toCommonJS(out.js.code));

  delete require.cache[tmp];
  var loaded = require(tmp);
  // svelte-loader exports the component as the module default. Keep that
  // contract here so `require('...view.svelte').default` works like in the
  // webpack bundle.
  module.exports = loaded;
  if (loaded && !loaded.default) { loaded.default = loaded; }
  if (!module.default) { module.default = loaded; }
}

module.exports.install = function install () {
  if (Object.prototype.hasOwnProperty.call(Module._extensions, '.svelte')) {
    throw new Error('svelte-require-hook: .svelte extension already registered');
  }
  Module._extensions['.svelte'] = compileAndCache;

  // plug-in html() functions do `require('../report/svelte-mount')`; in tests
  // that must resolve to the jsdom node mount (a plain CJS function).
  var mountPath = require.resolve('../lib/report/svelte-mount');
  require.cache[mountPath] = {
    id: mountPath,
    filename: mountPath,
    loaded: true,
    exports: require('./svelte-mount')
  };
};
