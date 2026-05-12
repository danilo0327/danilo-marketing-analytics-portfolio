const fallbackModel = {
  objective_benchmarks: {
    awareness: {
      avg_cpm: 11.5,
      avg_ctr: 0.45,
      avg_cvr: 0.6,
      avg_roas: 1.15,
      avg_dpvr: 0.85,
      avg_cpc: 2.56
    },
    consideration: {
      avg_cpm: 16.5,
      avg_ctr: 1.5,
      avg_cvr: 1.5,
      avg_roas: 1.9,
      avg_dpvr: 3.0,
      avg_cpc: 1.1
    },
    conversion: {
      avg_cpm: 23.5,
      avg_ctr: 2.5,
      avg_cvr: 4.2,
      avg_roas: 3.6,
      avg_dpvr: 5.5,
      avg_cpc: 0.94
    }
  }
};

async function loadModel() {
  try {
    const response = await fetch("js/model.json");
    if (!response.ok) {
      return fallbackModel;
    }
    return await response.json();
  } catch (error) {
    return fallbackModel;
  }
}

async function predictMetrics() {
  const budget = Number(document.getElementById("budgetInput").value);
  const objective = document.getElementById("objectiveInput").value;

  const model = await loadModel();
  const benchmark = model.objective_benchmarks[objective];

  const cpm = benchmark.avg_cpm;
  const ctr = benchmark.avg_ctr / 100;
  const cvr = benchmark.avg_cvr / 100;
  const dpvr = benchmark.avg_dpvr;
  const roas = benchmark.avg_roas;

  const impressions = (budget / cpm) * 1000;
  const clicks = impressions * ctr;
  const cpc = budget / Math.max(clicks, 1);
  const conversions = clicks * cvr;

  document.getElementById("predictionResults").innerHTML = `
    <h4>Estimated Campaign Performance</h4>
    <div class="kpi-grid">
      <div class="kpi"><span>Impressions</span><strong>${Math.round(impressions).toLocaleString()}</strong></div>
      <div class="kpi"><span>Clicks</span><strong>${Math.round(clicks).toLocaleString()}</strong></div>
      <div class="kpi"><span>CTR</span><strong>${benchmark.avg_ctr.toFixed(2)}%</strong></div>
      <div class="kpi"><span>CPC</span><strong>$${cpc.toFixed(2)}</strong></div>
      <div class="kpi"><span>CPM</span><strong>$${cpm.toFixed(2)}</strong></div>
      <div class="kpi"><span>DPVR</span><strong>${dpvr.toFixed(2)}%</strong></div>
      <div class="kpi"><span>ROAS</span><strong>${roas.toFixed(2)}x</strong></div>
      <div class="kpi"><span>CVR</span><strong>${benchmark.avg_cvr.toFixed(2)}%</strong></div>
    </div>

    <p>
      <strong>Note:</strong> This is a portfolio demo using generic benchmark data.
      In a real business environment, this model should be trained with historical campaign data
      by platform, objective, audience, placement, creative type, and attribution window.
    </p>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("runPrediction").addEventListener("click", predictMetrics);
});