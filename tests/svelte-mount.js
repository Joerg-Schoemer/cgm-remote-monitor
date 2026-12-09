'use strict';

/*
 * svelte-mount.js
 *
 * jsdom-capable mount for compiled Svelte 5 report views
 * (REPORTS-concept_DE.md, Abschnitt 4 und 9). In the browser, plug-in html()
 * functions mount views through lib/report/svelte-mount.js, which binds the
 * Svelte client runtime that webpack resolves for the bundle. Node's
 * `require('svelte')` resolves to the server build instead, whose mount()
 * throws, so jsdom tests use the Svelte client runtime directly. tests/hooks.js
 * remaps lib/report/svelte-mount to this module through the require cache.
 */

var path = require('path');

// Svelte's client init_operations reads Element.prototype, Node.prototype, ...
// which the browser provides as globals but plain jsdom installs do not.
function installConstructorGlobals () {
  var w = (typeof window !== 'undefined' && window) || (global && global.window);
  ['Element', 'Node', 'Text', 'DocumentFragment', 'HTMLElement', 'Comment', 'CharacterData', 'Range', 'customElements']
    .forEach(function (name) {
      if (typeof global[name] === 'undefined' && w && w[name]) {
        try { global[name] = w[name]; } catch { /* non-configurable global */ }
      }
    });
}

module.exports = function mountSvelte (Component, props) {
  installConstructorGlobals();

  var svelteRoot = path.dirname(require.resolve('svelte/package.json'));

  // init_operations must run on the same internal module instance the compiled
  // component imports (svelte/internal/client), or get_first_child throws.
  require(path.join(svelteRoot, 'src/internal/client/dom/operations.js')).init_operations();

  var client = require(path.join(svelteRoot, 'src/index-client.js'));

  var container = document.createElement('div');
  var instance = client.mount(Component, { target: container, props: props || {} });
  var node = container.firstElementChild || container;
  // Match lib/report/svelte-mount.js so a presenter can push data into the
  // mounted instance through `.svelteInstance` (setStats/setBasal, etc.).
  node.svelteInstance = instance;
  return node;
};
