import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

interface ProgressChartProps {
  data: Array<{
    week: string;
    mood: number;
  }>;
}

export default function ProgressChart({ data }: ProgressChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 0, 0, 0.05)" />
        <XAxis 
          dataKey="week" 
          stroke="#6B7280"
          fontSize={12}
        />
        <YAxis 
          domain={[0, 10]}
          stroke="#6B7280"
          fontSize={12}
        />
        <Line 
          type="monotone" 
          dataKey="mood" 
          stroke="#3B82F6" 
          strokeWidth={3}
          dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
          activeDot={{ r: 8, stroke: '#ffffff', strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
