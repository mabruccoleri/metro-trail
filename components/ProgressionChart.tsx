import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface ProgressionChartProps {
  data: { subject: string; A: number; fullMark: number }[];
}

const ProgressionChart: React.FC<ProgressionChartProps> = ({ data }) => {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#2D3B2D" strokeOpacity={0.2} />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#2B2B2B', fontSize: 12, fontFamily: 'Oswald' }} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
          <Radar
            name="My Skills"
            dataKey="A"
            stroke="#A65236" /* Brand Rust */
            fill="#A65236"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressionChart;