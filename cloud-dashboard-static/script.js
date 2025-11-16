document.addEventListener('DOMContentLoaded', loadData)
document.getElementById('refreshBtn').addEventListener('click', loadData)

function loadData() {
	fetch('data.json')
		.then((res) => res.json())
		.then((data) => {
			document.getElementById('cpu').innerText = data.cpu + '%'
			document.getElementById('memory').innerText = data.memory + '%'
			document.getElementById('storage').innerText = data.storage + '%'
			document.getElementById('cost').innerText = '$' + data.cost + '/hr'

			renderChart(data.usageTrend)
		})
		.catch((err) => console.error('Error loading data:', err))
}

function renderChart(usageTrend) {
	const ctx = document.getElementById('usageChart').getContext('2d')
	new Chart(ctx, {
		type: 'line',
		data: {
			labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
			datasets: [
				{
					label: 'CPU Usage (%)',
					data: usageTrend,
					borderColor: '#2b6cb0',
					fill: false,
					tension: 0.3,
				},
			],
		},
		options: {
			responsive: true,
			scales: {
				y: { beginAtZero: true, max: 100 },
			},
		},
	})
}
