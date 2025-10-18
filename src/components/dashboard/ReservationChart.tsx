import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useThemeCustomizer, colorPalettes } from "../theme/ThemeProvider";
import { useTheme } from "next-themes";
import { Select } from "../ui/select";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const ReservationChart: React.FC = () => {
  const { primaryColor } = useThemeCustomizer();
  const { resolvedTheme } = useTheme();
  const primaryHex = colorPalettes[primaryColor]?.[500] || '#22c55e';
  const secondaryShade = resolvedTheme === 'dark' ? 800 : 100;
  const secondaryHex = colorPalettes[primaryColor]?.[secondaryShade] || '#fde047';

  const labels = ["12 Jun", "13 Jun", "14 Jun", "15 Jun", "16 Jun", "17 Jun", "18 Jun"];

  const data = {
    labels,
    datasets: [
      {
        label: "Booked",
        data: [5, 6, 7, 8, 6, 7, 8],
        backgroundColor: primaryHex,
      },
      {
        label: "Canceled",
        data: [2, 1, 0, 1, 2, 1, 0],
        backgroundColor: secondaryHex,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
        position: "top" as const,
        labels: {
          color: "#4b5563", // gray-600
        },
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: "index" as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          color: "#4b5563", // gray-600
        },
        grid: {
          display: false,
        },
      },
      y: {
        stacked: true,
        ticks: {
          color: "#4b5563", // gray-600
          stepSize: 2,
        },
        grid: {
          color: "#e5e7eb", // gray-200
        },
      },
    },
  };

  return (
    <div className="card w-full h-[379px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Reservations</h3>
      </div>
      <div className="flex-1">
        <Bar key={primaryColor} options={options} data={data} height={140} />
      </div>
    </div>
  );
};

export default ReservationChart;
