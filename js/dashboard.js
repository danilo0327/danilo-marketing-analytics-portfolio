const campaignData = {
  "Google Ads": {
    "Campaign A": {
      spend: 12500,
      budget: 15000,
      impressions: [12000, 18000, 23000, 27000, 32000, 39000],
      clicks: [500, 730, 900, 1100, 1300, 1600],
      ctr: 4.1,
      roas: 2.8
    },
    "Campaign B": {
      spend: 8800,
      budget: 12000,
      impressions: [9000, 13000, 16000, 22000, 25000, 29000],
      clicks: [300, 520, 700, 850, 920, 1100],
      ctr: 3.7,
      roas: 2.1
    },
    "Campaign C": {
      spend: 18200,
      budget: 20000,
      impressions: [15000, 23000, 30000, 39000, 46000, 54000],
      clicks: [700, 980, 1400, 1700, 2100, 2500],
      ctr: 4.6,
      roas: 3.2
    }
  },

  "Meta Ads": {
    "Campaign A": {
      spend: 9500,
      budget: 16000,
      impressions: [30000, 45000, 56000, 72000, 85000, 99000],
      clicks: [420, 680, 820, 1020, 1300, 1500],
      ctr: 1.5,
      roas: 1.9
    },
    "Campaign B": {
      spend: 14200,
      budget: 18000,
      impressions: [40000, 62000, 80000, 102000, 130000, 155000],
      clicks: [600, 900, 1200, 1500, 1900, 2300],
      ctr: 1.48,
      roas: 2.4
    },
    "Campaign C": {
      spend: 6100,
      budget: 10000,
      impressions: [18000, 27000, 35000, 47000, 59000, 65000],
      clicks: [240, 390, 500, 680, 800, 940],
      ctr: 1.44,
      roas: 1.6
    }
  },

  "Amazon DSP": {
    "Campaign A": {
      spend: 22000,
      budget: 30000,
      impressions: [80000, 120000, 180000, 250000, 320000, 390000],
      clicks: [120, 180, 250, 320, 400, 520],
      ctr: 0.13,
      roas: 1.7
    },
    "Campaign B": {
      spend: 17500,
      budget: 25000,
      impressions: [60000, 95000, 150000, 210000, 260000, 330000],
      clicks: [100, 160, 210, 270, 340, 450],
      ctr: 0.14,
      roas: 2.3
    },
    "Campaign C": {
      spend: 9800,
      budget: 15000,
      impressions: [30000, 60000, 90000, 130000, 170000, 220000],
      clicks: [70, 110, 160, 220, 300, 360],
      ctr: 0.16,
      roas: 1.4
    }
  },

  "TikTok": {
    "Campaign A": {
      spend: 7600,
      budget: 12000,
      impressions: [50000, 80000, 120000, 160000, 210000, 260000],
      clicks: [500, 780, 1050, 1400, 1800, 2200],
      ctr: 0.85,
      roas: 1.5
    },
    "Campaign B": {
      spend: 10200,
      budget: 15000,
      impressions: [60000, 110000, 170000, 240000, 300000, 380000],
      clicks: [600, 900, 1300, 1750, 2200, 2800],
      ctr: 0.74,
      roas: 1.8
    },
    "Campaign C": {
      spend: 4300,
      budget: 9000,
      impressions: [20000, 50000, 80000, 120000, 150000, 190000],
      clicks: [180, 420, 690, 950, 1200, 1450],
      ctr: 0.76,
      roas: 1.2
    }
  },

  "The Trade Desk": {
    "Campaign A": {
      spend: 28000,
      budget: 35000,
      impressions: [100000, 180000, 280000, 390000, 520000, 670000],
      clicks: [150, 260, 380, 520, 680, 840],
      ctr: 0.13,
      roas: 2.0
    },
    "Campaign B": {
      spend: 19500,
      budget: 28000,
      impressions: [70000, 140000, 220000, 310000, 430000, 540000],
      clicks: [120, 220, 330, 470, 620, 780],
      ctr: 0.14,
      roas: 1.6
    },
    "Campaign C": {
      spend: 12400,
      budget: 20000,
      impressions: [50000, 90000, 160000, 230000, 300000, 390000],
      clicks: [90, 160, 250, 330, 440, 560],
      ctr: 0.14,
      roas: 1.3
    }
  }
};

let performanceChart;

function updateDashboard() {
  const platform = document.getElementById("platformSelect").value;
  const campaign = document.getElementById("campaignSelect").value;
  const data = campaignData[platform][campaign];

  const pacing = (data.spend / data.budget) * 100;

  document.getElementById("kpiSpend").textContent = `$${data.spend.toLocaleString()}`;
  document.getElementById("kpiPacing").textContent = `${pacing.toFixed(1)}%`;
  document.getElementById("kpiCtr").textContent = `${data.ctr.toFixed(2)}%`;
  document.getElementById("kpiRoas").textContent = `${data.roas.toFixed(1)}x`;

  const ctx = document.getElementById("performanceChart").getContext("2d");

  if (performanceChart) {
    performanceChart.destroy();
  }

  performanceChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
      datasets: [
        {
          label: "Impressions",
          data: data.impressions,
          yAxisID: "y",
          tension: 0.35
        },
        {
          label: "Clicks",
          data: data.clicks,
          yAxisID: "y1",
          tension: 0.35
        }
      ]
    },
    options: {
      responsive: true,
      interaction: {
        mode: "index",
        intersect: false
      },
      scales: {
        y: {
          type: "linear",
          position: "left"
        },
        y1: {
          type: "linear",
          position: "right",
          grid: {
            drawOnChartArea: false
          }
        }
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("platformSelect").addEventListener("change", updateDashboard);
  document.getElementById("campaignSelect").addEventListener("change", updateDashboard);
  updateDashboard();
});