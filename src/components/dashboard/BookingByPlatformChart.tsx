import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie } from "react-chartjs-2";
import { useThemeCustomizer, colorPalettes } from "../theme/ThemeProvider";

ChartJS.register(ArcElement, Tooltip, Legend);

const BookingByPlatformChart: React.FC = () => {
  const { primaryColor } = useThemeCustomizer();
  const primaryPalette = colorPalettes[primaryColor] || colorPalettes.brand;

  const data = {
    labels: [
      "Direct Booking",
      "Booking.com",
      "Agoda",
      "Airbnb",
      "Hotels.com",
      "Others",
    ],
    datasets: [
      {
        label: "Booking Platform",
        data: [61, 12, 11, 9, 5, 2],
        backgroundColor: [
          primaryPalette[500],
          primaryPalette[400],
          primaryPalette[300],
          primaryPalette[200],
          primaryPalette[100],
          primaryPalette[50],
        ],
        borderColor: [
          primaryPalette[500],
          primaryPalette[400],
          primaryPalette[300],
          primaryPalette[200],
          primaryPalette[100],
          primaryPalette[50],
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "right" as const,
        borderRadius: '10rem',
        labels: {
          color: "#fff",
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div className="card w-full h-[379px] flex flex-col">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Booking by Platform</h3>
      <Pie key={primaryColor} data={data} options={options} />
    </div>
  );
};

export default BookingByPlatformChart;
