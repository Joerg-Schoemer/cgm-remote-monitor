<script>
  /**
   * Static HTML scaffold for "Glucose distribution" (REPORTS-concept_DE.md,
   * Abschnitt 4.2, Migrationsschritt 4). The view keeps the report's bespoke
   * .gd-* structure, scoped under the shared .report root. The presenter
   * (`lib/report_plugins/glucosedistribution.js`) still fills the mount points
   * and the chart-style/range-mode/hour controls come in as pre-rendered HTML.
   */
  let {translate = (value) => value, chartStyle = '', rangeMode = '', hours = ''} = $props();
</script>

<section class="report" data-report="glucosedistribution">
  <header>
    <h2>{translate('Glucose distribution')}</h2>
  </header>
  <div class="gd-wrap">
    <div id="glucosedistribution-days"></div>
    {@html chartStyle}
    <div id="glucosedistribution-summary" class="gd-summary"></div>
    <div id="glucosedistribution-rangeselect" class="gd-rangeselect">
      <b>{translate('Range metrics')}:</b> {@html rangeMode}
    </div>
    <div class="gd-main">
      <div id="glucosedistribution-overviewchart" class="gd-tirchart"></div>
      <div class="report-card gd-card gd-reportcard"><div id="glucosedistribution-report"></div></div>
    </div>
    <div class="report-card gd-card gd-stability"><div id="glucosedistribution-stability"></div></div>
    <section id="glucosedistribution-pentagon" class="report-card gd-card gd-pentagon" aria-live="polite"></section>
    <div class="gd-hours">
      <div>{translate('Filter by hours')}:</div>
      <div class="gd-hours-list">{@html hours}</div>
    </div>
    <div id="explanation" class="gd-explanation">
      * {translate('This is only a rough estimation that can be very inaccurate and does not replace actual blood testing. The formula used is taken from:')}
      Nathan, David M., et al. "Translating the A1C assay into estimated average glucose values." <i>Diabetes care</i> 31.8 (2008): 1473-1478.<br/><br/>
      ** {translate('GMI (Glucose Management Indicator) estimates the laboratory A1c from the mean glucose. Time in Range is the percentage of readings between 70-180 mg/dL (3.9-10.0 mmol/L), Time in Tight Range between 70-140 mg/dL (3.9-7.8 mmol/L), and Time in Normal Range between 63-140 mg/dL (3.5-7.8 mmol/L); higher is better. CV (coefficient of variation) reflects glucose variability; 36% or lower is commonly considered stable.')}<br/><br/>
      {@html translate('GVI (Glycemic Variability Index) and PGS (Patient Glycemic Status) are measures developed by Dexcom, detailed <a href="')}
      https://web.archive.org/web/20160523152519/http://www.healthline.com/diabetesmine/a-new-view-of-glycemic-variability-how-long-is-your-line
      {@html translate('">can be found here</a>.')}<br/><br/>
      {translate('Time in fluctuation and Time in rapid fluctuation measure the % of time during the examined period, during which the blood glucose has been changing relatively fast or rapidly. Lower values are better.')}<br/><br/>
      {translate('Mean Total Daily Change is a sum of the absolute value of all glucose excursions for the examined period, divided by the number of days. Lower is better.')}<br/><br/>
      {translate('Mean Hourly Change is a sum of the absolute value of all glucose excursions for the examined period, divided by the number of hours in the period. Lower is better.')}<br/><br/>
      {translate('Out of Range RMS is calculated by squaring the distance out of range for all glucose readings for the examined period, summing them, dividing by the count and taking the square root. This metric is similar to in-range percentage but weights readings far out of range higher. Lower values are better.')}<br/><br/>
      {@html translate('Revised GMI provides an improvement on the estimate of HbA1c for those with tightly controlled diabetes, details <a href="')}
      https://web.archive.org/web/20250210181811/https://pmc.ncbi.nlm.nih.gov/articles/PMC11571357/
      {@html translate('">can be found here</a>.')}
    </div>
  </div>
</section>
