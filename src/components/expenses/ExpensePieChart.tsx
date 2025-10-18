import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  ChartOptions,
  Plugin,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useThemeCustomizer, colorPalettes } from '../theme/ThemeProvider';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ExpensePieChartProps {
  data: {
    category: string;
    value: number;
    color: string;
  }[];
  totalExpense: number;
}

const centerTextPlugin: Plugin<'pie'> = {
  id: 'centerText',
  beforeDraw(chart) {
    const { ctx, width, height } = chart;
    ctx.save();

    // Use optional chaining and fallback for centerText plugin options
    const totalExpenseText = (chart.config.options?.plugins as any)?.centerText?.totalExpense || '';
    const text1 = `$${totalExpenseText}`;
    const text2 = 'Total Expense';

    const fontSizeNum = 1.2;
    const text1X = width / 2;
    const text1Y = height / 2 - 10;
    const text2X = width / 2;
    const text2Y = height / 2 + 15;

    ctx.textAlign = 'center';
    ctx.fillText(text1, text1X, text1Y);
    ctx.font = `normal ${(fontSizeNum / 1.8).toFixed(2)}em sans-serif`;
    ctx.fillText(text2, text2X, text2Y);

    ctx.restore();
  },
};

export const ExpensePieChart: React.FC<ExpensePieChartProps> = ({ data, totalExpense }) => {
  const { primaryColor } = useThemeCustomizer();

  // Theme colors using colorPalettes for consistency
  const themeColors = useMemo(() => [
    colorPalettes[primaryColor]?.[500] || '#465fff',
    colorPalettes[primaryColor]?.[600] || '#3641f5',
    colorPalettes[primaryColor]?.[700] || '#2a31d8',
    colorPalettes[primaryColor]?.[800] || '#252dae',
    colorPalettes[primaryColor]?.[900] || '#262e89',
  ], [primaryColor]);

  const chartData = {
    labels: data.map(d => d.category),
    datasets: [
      {
        data: data.map(d => d.value),
        backgroundColor: themeColors.length > 0
          ? data.map((d, index) => themeColors[index % themeColors.length])
          : data.map(d => d.color),
        borderWidth: 1,
      },
    ],
  };

  const options: ChartOptions<'pie'> = {
    responsive: true,
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const percentage = ((value / totalExpense) * 100).toFixed(2);
            return `${label}: $${value} (${percentage}%)`;
          },
        },
      },
      // Use type assertion to bypass TS error for custom plugin options
      ...( { centerText: { totalExpense: totalExpense.toLocaleString() } } as any ),
    },
  };

  return (
    <div>
      <div style={{ maxWidth: '300px', margin: '0 auto' }}>
        <Pie data={chartData} options={options} plugins={[centerTextPlugin]} />
      </div>
      <div className="mt-4">
        {data.map((d, index) => {
          const percentage = ((d.value / totalExpense) * 100).toFixed(2);
          return (
            <div key={d.category} className="flex items-center mb-4">
              <div
                className='w-8 h-2 mr-2'
                style={{ backgroundColor: themeColors.length > 0 ? themeColors[index % themeColors.length] : d.color }}
              />
              <div className='text-xs'>{d.category} ({percentage}%)</div>
              <div className='ml-auto text-xs'>${d.value.toLocaleString()}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
