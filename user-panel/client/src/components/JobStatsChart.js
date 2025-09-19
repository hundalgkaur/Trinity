import React, { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const JobStatsChart = ({ data }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy(); // Destroy existing chart before re-rendering
    }

    if (chartRef.current && data && data.length > 0) {
      const ctx = chartRef.current.getContext('2d');

      const labels = data.map(item => item._id);
      const counts = data.map(item => item.count);

      chartInstance.current = new Chart(ctx, {
        type: 'bar', // You can change this to 'pie', 'doughnut', etc.
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Jobs by Type',
              data: counts,
              backgroundColor: [
                'rgba(255, 99, 132, 0.6)',
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 206, 86, 0.6)',
                'rgba(75, 192, 192, 0.6)',
                'rgba(153, 102, 255, 0.6)',
                'rgba(255, 159, 64, 0.6)',
              ],
              borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)',
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top',
              labels: {
                color: 'var(--color-text-light)', // Adjust legend text color
              },
            },
            title: {
              display: true,
              text: 'Job Distribution by Type',
              color: 'var(--color-primary)', // Adjust title text color
            },
          },
          scales: {
            x: {
              ticks: {
                color: 'var(--color-text-medium)', // Adjust x-axis label color
              },
              grid: {
                color: 'rgba(255, 255, 255, 0.1)', // Adjust grid line color
              },
            },
            y: {
              ticks: {
                color: 'var(--color-text-medium)', // Adjust y-axis label color
                beginAtZero: true,
              },
              grid: {
                color: 'rgba(255, 255, 255, 0.1)', // Adjust grid line color
              },
            },
          },
        },
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  return (
    <div style={{ width: '100%', height: '300px' }}>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default JobStatsChart;
