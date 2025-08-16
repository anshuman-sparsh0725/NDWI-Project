const tooltipTitleCallback = function(tooltipItems) {
            const item = tooltipItems[0];
            let label = item.chart.data.labels[item.dataIndex];
            if (Array.isArray(label)) {
                return label.join(' ');
            } else {
                return label;
            }
        };
        
        const areaCtx = document.getElementById('areaCompositionChart').getContext('2d');
        new Chart(areaCtx, {
            type: 'doughnut',
            data: {
                labels: ['Surface Water', 'Land & Vegetation'],
                datasets: [{
                    label: 'Area Composition',
                    data: [28, 72],
                    backgroundColor: [
                        '#58508D',
                        '#E0E0E0'
                    ],
                    borderColor: '#FFFFFF',
                    borderWidth: 4,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: {
                                size: 14,
                                family: 'Inter'
                            },
                            color: '#333'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            title: tooltipTitleCallback
                        }
                    }
                }
            }
        });

        const distCtx = document.getElementById('ndwiDistributionChart').getContext('2d');
        new Chart(distCtx, {
            type: 'bar',
            data: {
                labels: ['-0.8', '-0.6', '-0.4', '-0.2', '0.0', '0.2', '0.4', '0.6', '0.8'],
                datasets: [{
                    label: 'Pixel Count',
                    data: [5, 12, 45, 80, 110, 250, 180, 90, 30],
                    backgroundColor: (context) => {
                        const value = context.dataset.data[context.dataIndex];
                        const label = context.chart.data.labels[context.dataIndex];
                        return parseFloat(label) > 0 ? '#58508D' : '#BC5090';
                    },
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Relative Pixel Count'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'NDWI Value'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            title: tooltipTitleCallback
                        }
                    }
                }
            }
        });