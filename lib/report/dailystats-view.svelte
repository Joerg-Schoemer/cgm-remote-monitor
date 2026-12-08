<script>
  /**
   * Static HTML scaffold for "Daily Stats" (REPORTS-concept_DE.md, Abschnitt 4.2,
   * Migrationsschritt 4). The presenter (`lib/report_plugins/dailystats.js`)
   * still fills the mount point (#dailystats-report) with jQuery/D3, and the
   * chart-style control comes in as pre-rendered HTML via the `chartStyle` prop.
   */
  let {translate = (value) => value, chartStyle = '', stats = ''} = $props();
</script>

<section class="report" data-report="dailystats">
  <header>
    <h2>{translate('Daily stats report')}</h2>
    {@html chartStyle}
  </header>
  <div class="report-grid">
    <div class="report-card" data-span="full">
      <div class="report-scroll" id="dailystats-report"></div>
    </div>
  </div>
</section>
