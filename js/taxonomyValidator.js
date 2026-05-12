function validateCampaignTaxonomy() {
  const input = document.getElementById("campaignNameInput").value.trim();
  const parts = input.split("-").map(part => part.trim());

  const validBusinessLines = ["GHC", "GPC"];
  const validFunnelPhases = ["awareness", "consideration", "conversion"];
  const validAdTypes = ["video", "display", "search", "banner", "olv", "stv"];
  const validMetrics = ["CPM", "CPC", "CPA", "ROAS", "CTR", "DPVR", "CVR"];

  const results = [];

  if (parts.length !== 7) {
    results.push(failTax(`Expected 7 components, but found ${parts.length}.`));
  } else {
    results.push(passTax("Campaign name has the correct number of components."));
  }

  const [
    businessLine,
    brand,
    funnelPhase,
    adType,
    sizeOrDuration,
    metric,
    fiscalYear
  ] = parts;

  if (validBusinessLines.includes(businessLine)) {
    results.push(passTax("Business line is valid."));
  } else {
    results.push(failTax("Business line must be GHC or GPC."));
  }

  if (brand && brand.length >= 2) {
    results.push(passTax("Brand value is present."));
  } else {
    results.push(failTax("Brand value is missing or too short."));
  }

  if (validFunnelPhases.includes((funnelPhase || "").toLowerCase())) {
    results.push(passTax("Funnel phase is valid."));
  } else {
    results.push(failTax("Funnel phase must be awareness, consideration, or conversion."));
  }

  if (validAdTypes.includes((adType || "").toLowerCase())) {
    results.push(passTax("Ad type is valid."));
  } else {
    results.push(failTax("Ad type must be video, display, search, banner, OLV, or STV."));
  }

  const durationRegex = /^\d+s$/i;
  const dimensionRegex = /^\d+x\d+$/i;

  if (durationRegex.test(sizeOrDuration || "") || dimensionRegex.test(sizeOrDuration || "")) {
    results.push(passTax("Size or duration format is valid."));
  } else {
    results.push(failTax("Size/duration must follow a format like 15s, 30s, 300x250, or 1920x1080."));
  }

  if (validMetrics.includes(metric)) {
    results.push(passTax("Metric is valid."));
  } else {
    results.push(failTax("Metric must be CPM, CPC, CPA, ROAS, CTR, DPVR, or CVR."));
  }

  if (/^FY\d{2}$/i.test(fiscalYear || "")) {
    results.push(passTax("Fiscal year format is valid."));
  } else {
    results.push(failTax("Fiscal year must follow the FY26 format."));
  }

  document.getElementById("taxonomyResults").innerHTML = `
    <h4>Taxonomy Validation Results</h4>
    <p><strong>Required structure:</strong> BusinessLine-Brand-FunnelPhase-AdType-SizeOrDuration-Metric-FiscalYear</p>
    <ul>${results.map(item => `<li>${item}</li>`).join("")}</ul>
  `;
}

function passTax(message) {
  return `<span class="result-pass">PASS:</span> ${message}`;
}

function failTax(message) {
  return `<span class="result-fail">FAIL:</span> ${message}`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("validateCampaignName").addEventListener("click", validateCampaignTaxonomy);
});