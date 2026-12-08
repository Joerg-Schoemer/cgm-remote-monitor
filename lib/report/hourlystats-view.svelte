<script>
  /**
   * Static HTML scaffold for "Hourly stats" (REPORTS-concept_DE.md, Abschnitt 3.4/4.2).
   * The presenter (`lib/report_plugins/hourlystats.js`) still fills the mount
   * points (#hourlystats-overviewchart, #hourlystats-report, #hourlystats-basal)
   * with jQuery/D3, unchanged from before. This component only owns the markup.
   */
  let {translate = (value) => value} = $props();
</script>

<section class="report" data-report="hourlystats">
  <header><h2>{translate('Hourly stats')}</h2></header>
  <div class="report-grid">
    <figure class="report-card" data-span="full">
      <h3>{translate('Box plot')}</h3>
      <div class="report-scroll"><div id="hourlystats-overviewchart"></div></div>
    </figure>
    <div class="report-card" data-span="full">
      <h3>{translate('Data')}</h3>
      <div class="report-scroll"><div id="hourlystats-report"></div></div>
    </div>
    <div class="report-card" data-span="full">
      <h3>{translate('Hourly basal adjustments (U)')}</h3>
      <p>{translate('Each hour shows reduced basal, additional basal and the net adjustment, in units (U), calculated from uploaded temporary basals and the basal profile.')}</p>
      <p class="hourly-basal-legend">{translate('Averages use available days for each hour. Counts in parentheses show days with a net reduction or increase. A dash means unavailable data or an hour skipped by daylight saving; repeated hours are combined. Hours follow the report timezone.')}</p>
      <div id="hourlystats-basal"></div>
    </div>
  </div>
</section>