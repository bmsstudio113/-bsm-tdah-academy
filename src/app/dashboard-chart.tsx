'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

const chartData = [
  { month: 'Janeiro', progress: 65 },
  { month: 'Fevereiro', progress: 59 },
  { month: 'Março', progress: 80 },
  { month: 'Abril', progress: 81 },
  { month: 'Maio', progress: 56 },
  { month: 'Junho', progress: 72 },
];

const chartConfig = {
  progress: {
    label: 'Progresso',
    color: 'hsl(var(--primary))',
  },
};

export function DashboardChart() {
  return (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="progress" fill="var(--color-progress)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
