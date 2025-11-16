'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'Jan', value: 20 },
  { name: 'Fev', value: 35 },
  { name: 'Mar', value: 50 },
  { name: 'Abr', value: 40 },
  { name: 'Mai', value: 60 },
  { name: 'Jun', value: 45 },
];

export default function DashboardChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}
