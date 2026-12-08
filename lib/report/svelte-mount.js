'use strict';

// Mounts a compiled Svelte 5 component into a detached container and
// returns that container, so plug-in html() functions can keep returning
// something jQuery's .append() accepts (REPORTS-concept_DE.md, Abschnitt 9.1/9.6).
module.exports = function mountSvelte (Component, props) {
  var svelte = require('svelte');
  var container = document.createElement('div');
  svelte.mount(Component, {target: container, props: props || {}});
  return container.firstElementChild || container;
};
