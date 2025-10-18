import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useThemeCustomizer, colorPalettes } from "../theme/ThemeProvider";
import { useTheme } from "next-themes";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const RevenueChart: React.FC = () => {
  const { primaryColor } = useThemeCustomizer();
  const { resolvedTheme } = useTheme();
  const primaryHex = colorPalettes[primaryColor]?.[500] || '#22c55e';

  const labels = ["Dec 2027", "Jan 2028", "Feb 2028", "Mar 2028", "Apr 2028", "May 2028"];

  const data = {
    labels,
    datasets: [
      {
        label: "Total Revenue",
        data: [200000, 250000, 315060, 280000, 300000, 320000],
        borderColor: primaryHex,
        backgroundColor: hexToRgba(primaryHex, 0.3),
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        // pointBackgroundColor: "#22c55e", // green-500
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        mode: "x" as const,
        intersect: false,
        callbacks: {
          label: function (context: any) {
            return `Total Revenue $${context.parsed.y.toLocaleString()}`;
          },
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          // color: "#4b5563", // gray-600
          callback: function (value: any) {
            return `$${value / 1000}K`;
          },
        },
      },
    },
  };

  return (
    <div className="card h-[278px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue</h3>
        <div className="text-sm text-gray-500 dark:text-gray-400">Last 6 Months</div>
      </div>
      <div className="flex-1">
        <Line key={primaryColor} options={options} data={data}/>
      </div>
    </div>
  );
};

export default RevenueChart;
