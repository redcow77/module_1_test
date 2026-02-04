// Trends Page JavaScript

// Initialize trends page when loaded
function initTrendsPage() {
    // Draw sparkline charts for trending topics
    drawSparkline('spark-ai', [20, 25, 35, 42, 55, 68, 85, 100], '#e74c3c');
    drawSparkline('spark-ev', [30, 35, 40, 50, 60, 75, 88, 100], '#3498db');
    drawSparkline('spark-bio', [40, 42, 50, 55, 62, 70, 85, 100], '#2ecc71');
    drawSparkline('spark-battery', [25, 32, 45, 55, 70, 85, 95, 100], '#f39c12');

    // Draw sector trend charts
    drawSectorTrendChart('sector-chart-tech', generateTrendData(30, 0.5));
    drawSectorTrendChart('sector-chart-auto', generateTrendData(30, 0.3));
    drawSectorTrendChart('sector-chart-ecom', generateTrendData(30, -0.1));
    drawSectorTrendChart('sector-chart-battery', generateTrendData(30, 0.7));

    // Draw comparison chart
    drawComparisonChart();
}

// Draw sparkline (mini trend chart)
function drawSparkline(canvasId, data, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const step = width / (data.length - 1);

    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    data.forEach((value, index) => {
        const x = index * step;
        const y = height - ((value - min) / range) * height;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();
}

// Generate trend data
function generateTrendData(days, trend) {
    const data = [];
    let value = 100;

    for (let i = 0; i < days; i++) {
        value += (Math.random() - 0.5) * 5 + trend;
        data.push(Math.max(80, Math.min(120, value)));
    }

    return data;
}

// Draw sector trend chart
function drawSectorTrendChart(canvasId, data) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;

    ctx.clearRect(0, 0, width, height);

    // Calculate bounds
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const step = chartWidth / (data.length - 1);

    // Draw grid lines
    ctx.strokeStyle = '#ecf0f1';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
        const y = padding + (chartHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#95a5a6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw trend line
    ctx.strokeStyle = data[data.length - 1] > data[0] ? '#2ecc71' : '#e74c3c';
    ctx.lineWidth = 3;
    ctx.beginPath();

    data.forEach((value, index) => {
        const x = padding + index * step;
        const y = height - padding - ((value - min) / range) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Fill area under curve
    ctx.lineTo(width - padding, height - padding);
    ctx.lineTo(padding, height - padding);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, data[data.length - 1] > data[0] ? 'rgba(46, 204, 113, 0.3)' : 'rgba(231, 76, 60, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw labels
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';

    for (let i = 0; i <= 4; i++) {
        const value = min + (range / 4) * (4 - i);
        const y = padding + (chartHeight / 4) * i;
        ctx.fillText(value.toFixed(1), padding - 10, y + 4);
    }
}

// Draw multi-sector comparison chart
function drawComparisonChart() {
    const canvas = document.getElementById('trend-comparison-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 50;

    ctx.clearRect(0, 0, width, height);

    const days = 30;
    const sectors = [
        { name: '기술', color: '#3498db', trend: 0.4 },
        { name: '자동차', color: '#e74c3c', trend: 0.3 },
        { name: '배터리', color: '#2ecc71', trend: 0.7 },
        { name: '전자상거래', color: '#f39c12', trend: -0.1 }
    ];

    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const step = chartWidth / (days - 1);

    // Draw grid
    ctx.strokeStyle = '#ecf0f1';
    ctx.lineWidth = 1;

    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#95a5a6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw each sector line
    sectors.forEach(sector => {
        const data = generateTrendData(days, sector.trend);
        const max = 120;
        const min = 80;
        const range = max - min;

        ctx.strokeStyle = sector.color;
        ctx.lineWidth = 3;
        ctx.beginPath();

        data.forEach((value, index) => {
            const x = padding + index * step;
            const y = height - padding - ((value - min) / range) * chartHeight;

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();
    });

    // Draw labels
    ctx.fillStyle = '#7f8c8d';
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';

    for (let i = 0; i <= 5; i++) {
        const value = 80 + (40 / 5) * (5 - i);
        const y = padding + (chartHeight / 5) * i;
        ctx.fillText(value.toFixed(0), padding - 10, y + 4);
    }

    // Draw time labels
    ctx.textAlign = 'center';
    const timeLabels = ['30일 전', '20일 전', '10일 전', '오늘'];
    timeLabels.forEach((label, index) => {
        const x = padding + (chartWidth / 3) * index;
        ctx.fillText(label, x, height - padding + 25);
    });
}

// Initialize charts when trends page is shown
const trendsNav = document.querySelector('[data-page="trends"]');
if (trendsNav) {
    trendsNav.addEventListener('click', function() {
        setTimeout(initTrendsPage, 100);
    });
}

// Update trend data periodically
setInterval(function() {
    const trendsPage = document.getElementById('trends-page');
    if (trendsPage && trendsPage.classList.contains('active')) {
        // Update topic growth percentages
        const growthElements = document.querySelectorAll('.topic-growth');
        growthElements.forEach(el => {
            const currentValue = parseInt(el.textContent.replace(/[+%]/g, ''));
            const change = Math.floor(Math.random() * 20) - 5;
            const newValue = Math.max(50, currentValue + change);
            el.textContent = `+${newValue}%`;
        });

        // Update sector performances
        const perfElements = document.querySelectorAll('.sector-performance span:first-child');
        perfElements.forEach(el => {
            const currentValue = parseFloat(el.textContent.replace(/[+%-]/g, ''));
            const isPositive = el.textContent.includes('+');
            const change = (Math.random() - 0.5) * 0.5;
            const newValue = currentValue + change;

            if (newValue > 0) {
                el.parentElement.classList.remove('negative');
                el.parentElement.classList.add('positive');
                el.textContent = `+${newValue.toFixed(1)}%`;
            } else {
                el.parentElement.classList.remove('positive');
                el.parentElement.classList.add('negative');
                el.textContent = `${newValue.toFixed(1)}%`;
            }
        });
    }
}, 5000);
