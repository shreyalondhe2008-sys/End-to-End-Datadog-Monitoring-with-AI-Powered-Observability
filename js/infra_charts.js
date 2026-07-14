// Infrastructure Charts Logic
document.addEventListener('DOMContentLoaded', function() {
    
    // Chart Configuration
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false, // Crucial for fitting into CSS height
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: { 
                grid: { color: '#333' },
                ticks: { color: 'white' }
            },
            y: { 
                grid: { color: '#333' },
                ticks: { color: 'white' }
            }
        }
    };

    // Initialize CPU Chart
    const cpuCtx = document.getElementById('cpuChart').getContext('2d');
    const cpuChart = new Chart(cpuCtx, {
        type: 'line',
        data: {
            labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25'],
            datasets: [{
                label: 'CPU %',
                data: [45, 52, 48, 60, 55, 58],
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: chartOptions
    });

    // Initialize Memory Chart
    const memCtx = document.getElementById('memoryChart').getContext('2d');
    const memoryChart = new Chart(memCtx, {
        type: 'line',
        data: {
            labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25'],
            datasets: [{
                label: 'Memory %',
                data: [60, 62, 65, 63, 68, 70],
                borderColor: '#FF9800',
                backgroundColor: 'rgba(255, 152, 0, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: chartOptions
    });

    // Initialize Disk Chart
    const diskCtx = document.getElementById('diskChart').getContext('2d');
    const diskChart = new Chart(diskCtx, {
        type: 'bar',
        data: {
            labels: ['Read', 'Write'],
            datasets: [{
                label: 'Disk I/O',
                data: [120, 85],
                backgroundColor: ['#4CAF50', '#2196F3']
            }]
        },
        options: chartOptions
    });

    // Initialize Network Chart
    const netCtx = document.getElementById('networkChart').getContext('2d');
    const networkChart = new Chart(netCtx, {
        type: 'line',
        data: {
            labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25'],
            datasets: [{
                label: 'Inbound',
                data: [50, 55, 60, 58, 62, 65],
                borderColor: '#4CAF50',
                tension: 0.4
            }, {
                label: 'Outbound',
                data: [30, 35, 32, 38, 40, 42],
                borderColor: '#E91E63',
                tension: 0.4
            }]
        },
        options: chartOptions
    });

    // Populate Hosts Table
    const hostsData = [
        { name: 'web-server-01', status: 'Healthy', cpu: '45%', mem: '60%', updated: '2 mins ago' },
        { name: 'db-server-01', status: 'Warning', cpu: '78%', mem: '82%', updated: '1 min ago' },
        { name: 'app-server-01', status: 'Healthy', cpu: '32%', mem: '45%', updated: '3 mins ago' }
    ];

    const tbody = document.getElementById('hosts-tbody');
    hostsData.forEach(host => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${host.name}</td>
            <td><span class="status-badge ${host.status.toLowerCase()}">${host.status}</span></td>
            <td>${host.cpu}</td>
            <td>${host.mem}</td>
            <td>${host.updated}</td>
        `;
        tbody.appendChild(row);
    });

    // Simulate Real-time Updates
    setInterval(() => {
        // Update CPU Value
        const newCpu = Math.floor(Math.random() * 40) + 40;
        document.getElementById('cpu-value').textContent = newCpu + '%';
        
        // Update Memory Value
        const newMem = Math.floor(Math.random() * 30) + 50;
        document.getElementById('memory-value').textContent = newMem + '%';
        
        // Update Chart Data (Simulated)
        const newData = cpuChart.data.datasets[0].data.slice(1);
        newData.push(newCpu);
        cpuChart.data.datasets[0].data = newData;
        cpuChart.update();
        
    }, 5000); // Update every 5 seconds
});