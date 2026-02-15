window.addEventListener("DOMContentLoaded", function () {
  const canvas = document.getElementById("summaryChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: [
        "Vehicle Success",
        "Vehicle Fail",
        "Vehicle Mismatch",
        "Pedestrian Success",
        "Pedestrian Fail"
      ],
      datasets: [
        {
          label: "Attempts",
          data: [
            vehicleStats.success || 0,
            vehicleStats.failed || 0,
            vehicleStats.mismatch || 0,
            pedestrianStats.success || 0,
            pedestrianStats.failed || 0
          ],
          backgroundColor: [
            "#00B894",
            "#FF4D4D",
            "#FFD166",
            "#00BFFF",
            "#FF4D4D"
          ],
          borderWidth: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true } }
    }
  });
});
