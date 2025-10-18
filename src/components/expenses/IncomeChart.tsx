import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useThemeCustomizer, colorPalettes } from '../theme/ThemeProvider';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

interface IncomeChartProps {
  data: {
    month: string;
    income: number;
  }[];
}

export const IncomeChart: React.FC<IncomeChartProps> = ({ data }) => {
  const { primaryColor } = useThemeCustomizer();
  const primaryHex = colorPalettes[primaryColor]?.[500] || '#22c55e';

  const chartData = {
    labels: data.map(d => d.month),
    datasets: [
      {
        label: 'Income',
        data: data.map(d => d.income),
        backgroundColor: hexToRgba(primaryHex, 0.7),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        display: true,
      },
      y: {
        display: true,
        beginAtZero: true,
      },
    },
  };

  const totalIncome = data.reduce((sum, d) => sum + d.income, 0);

  return (
    <div>
      <Bar data={chartData} options={options} height={300} width={400} />
      <div className="mt-4 text-center text-lg font-semibold">
        Total Income: ${totalIncome.toLocaleString()}
      </div>
    </div>
  );
};
