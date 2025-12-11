import React from 'react';
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

interface RadialScoreProps {
  score: number;
}

const RadialScore: React.FC<RadialScoreProps> = ({ score }) => {
  const data = [{ name: 'Score', value: score }];
  
  // Colors adapted for light mode (darker/bolder)
  let color = '#059669'; // Emerald 600
  if (score < 50) color = '#e11d48'; // Rose 600
  else if (score < 80) color = '#d97706'; // Amber 600

  return (
    <div className="relative w-40 h-40 mx-auto">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" barSize={12} data={data} startAngle={90} endAngle={-270}>
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: '#f3f4f6' }}
            clockWise
            dataKey="value"
            cornerRadius={0} // Sharp corners for brutalist feel
            fill={color}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-4xl font-serif font-bold text-black">{score}</span>
        <span className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-bold">Trust Score</span>
      </div>
    </div>
  );
};

export default RadialScore;