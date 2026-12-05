'use strict';

// Common look of the report data tables. The look itself lives in CSS, driven by classes:
//   .report-table          bordered cells, tinted header, alternating rows and a row hover
//   .report-table-striped  only alternating rows and the row hover (tables that keep their own look)
// The alternating rows are tagged here, because the position of the header row differs between the tables.
module.exports = function reportTable (table, options) {
  const $ = window.$;
  const element = $(table);
  element.addClass(options && options.look === false ? 'report-table-striped' : 'report-table');
  if (options && options.stripe === false) { return element; } // the caller tags the alternating rows itself
  element.find('tr').filter(function () { return $(this).children('td').length > 0; })
    .each(function (index) { $(this).toggleClass('report-row-alt', index % 2 === 1); });
  return element;
};
