<script>
  /**
   * Static HTML scaffold for "Weekly Distribution" (REPORTS-concept_DE.md,
   * Abschnitt 4.2, Migrationsschritt 4). The presenter
   * (`lib/report_plugins/success.js`) still renders the quarter grid into
   * #success-grid; this component only owns the responsive markup.
   */
  let {translate = (value) => value} = $props();
</script>

<section class="report" data-report="success">
  <header>
    <h2>{translate('Weekly Distribution')}</h2>
  </header>
  <div class="report-grid">
    <div class="report-card" data-span="full"><div id="success-grid"></div></div>
  </div>
</section>
