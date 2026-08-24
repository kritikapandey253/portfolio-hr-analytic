onst ctx = document.getElementById('turnoverChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Sales', 'Tech/Eng', 'Operations', 'Marketing', 'HR'],
    datasets: [{
      label: 'Turnover Rate (%)',
      data: [18.5, 14.2, 12.1, 9.8, 6.4],
      backgroundColor: '#16392d',
      hoverBackgroundColor: '#1c4537',
      borderRadius: 6
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 22,
        grid: { color: '#e0e7e3' }
      },
      x: {
        grid: { display: false }
      }
    }
  }
});