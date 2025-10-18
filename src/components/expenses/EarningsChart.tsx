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
import { useTheme } from 'next-themes';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface EarningsChartProps {
  data: {
    month: string;
    income: number;
    expense: number;
  }[];
}

const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const EarningsChart: React.FC<EarningsChartProps> = ({ data }) => {
  const { primaryColor } = useThemeCustomizer();
  const { resolvedTheme } = useTheme();
  const primaryHex = colorPalettes[primaryColor]?.[500] || '#22c55e';
  const secondaryShade = resolvedTheme === 'dark' ? 800 : 100;
  const secondaryHex = colorPalettes[primaryColor]?.[secondaryShade] || '#fde047';
  
  const chartData = {
    labels: data.map(d => d.month),
    datasets: [
      {
        label: 'Income',
        data: data.map(d => d.income),
        backgroundColor: hexToRgba(primaryHex, 0.7),
      },
      {
        label: 'Expense',
        data: data.map(d => d.expense),
        backgroundColor: hexToRgba(secondaryHex, 0.7),
      },
    ],
  };

  const options = {
    responsive: true,
    layout: {
      padding: 40,
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
        beginAtZero: true,
      },
    },
  };

  return <Bar data={chartData} options={options} />;
};
