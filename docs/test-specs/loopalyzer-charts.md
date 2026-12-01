# Loopalyzer charts

The five Loopalyzer charts (glucose, basal profile, temp basal delta, IOB, COB)
are D3 SVG drawn by `lib/report/loopalyzer-chart.js`. Flot is not used anywhere
any more. The report builds the data (288 five-minute slots, see
[daylight-saving clock slots](loopalyzer-dst.md)) and passes each chart to
`loopalyzer.plot(selector, spec)`.

## Spec

`spec` is `{label, height, axisStart, xLabels, yMin, yMax, series, markings}`:

- `series`: `{id, label, data: [[Date, value]], type: 'bars' | 'line' | 'dots'}`.
  Missing values (`NaN`) leave a gap in lines and no bar.
- `markings`: `{kind, x: [Date, Date], y: [from, to]}`, drawn below the series.
  Kinds are `timeshift`, `range` (target range), `treatment` (bolus or meal,
  height is the amount) and `zero` (zero line of the temp basal delta).
- `xLabels`: hour labels under the chart; only the last chart (COB) has them.
- `yMin`/`yMax`: fixed axis bounds (glucose 0-400 mg/dL or 0-20 mmol/L; temp basal
  delta -1..1 when there is no delta). Otherwise the axis follows the data.

## Rendering

- Colours, translucent bar fill and the lighter opaque bar outline come from CSS
  (`.la-series-<id>`, `.la-marking-<kind>`, custom properties `--loopalyzer-*`
  in `report.css` and `report-dark.css`).
- All `rect` geometry is rounded to one decimal; both edges of a bar are rounded
  so neighbouring five-minute bars meet without gaps.
- Charts are drawn once for the container width at render time. A legend lists
  the labelled series. There is no hover tooltip.

## Automatic boluses

With Loop's `automaticBolus` strategy the temp basal hardly changes; correction
boluses flagged `automatic` are shown in the temp basal delta chart as a second
series, converted to the rate that would deliver the same insulin in five
minutes (U x 12 = U/h) and averaged over all selected days. Boluses within the
absorption time of a carbs treatment (time + `duration` minutes) belong to the
meal and are left out.

## Tests

`tests/loopalyzer-chart.test.js` draws specs with the real module (bars, gaps,
negative values, markings, legend, axes, one-decimal geometry).
`tests/loopalyzer-report.test.js` stubs `loopalyzer.plot` to inspect the series
and markings the report produces, and renders all five charts for real once.
`tests/browser/legacy-reports.test.js` compares the plotted series with the
characterized data in a real browser.
