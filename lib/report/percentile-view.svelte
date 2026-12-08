<script>
  /**
   * Static HTML scaffold for the "Glucose Percentile" report
   * (REPORTS-concept_DE.md, Abschnitt 4.2, Migrationsschritt 4). The presenter
   * (`lib/report_plugins/percentile.js`) still draws the D3 chart into
   * #percentile-chart; this component only owns the responsive markup.
   */
  let {translate = (value) => value} = $props();
</script>

<section class="report" data-report="percentile">
  <header>
    <h2>{translate('Glucose Percentile report')}</h2>
  </header>
  <div class="report-grid">
    <div class="report-card percentile-wrap" data-span="full">
      <div class="chart report-scroll" id="percentile-chart"></div>
    </div>
  </div>
</section>
