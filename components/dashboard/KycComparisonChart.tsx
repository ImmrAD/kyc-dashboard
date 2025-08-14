"use client";

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { BarChart3, List } from 'lucide-react';

const chartData = [
  { name: 'Individual', Today: 360, Yesterday: 300 },
  { name: 'Non Individual', Today: 305, Yesterday: 250 },
];


const COLORS = {
  today: '#2563eb',     
  yesterday: '#dbeafe', 
};

export default function KycComparisonChart() {
  return (
    <div className="bg-white p-6 -mt-6 h-[400px] flex flex-col">
      <div className="flex justify-end items-center mb-4 h-8">
        <div className="flex items-center  rounded-md p-0.5">
          <button className="p-1.5 bg-gray-100 rounded-sm">
            <BarChart3 className="h-4 w-4 text-gray-700" />
          </button>
          <button className="p-1.5">
            <List className="h-4 w-4 text-gray-700" />
          </button>
        </div>
      </div>

      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={8}>
            <Legend
              verticalAlign="top"
              align="center"
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ paddingBottom: '20px' }}
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 14 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 12 }}
              width={30}
            />
            <Tooltip
              cursor={{ fill: 'rgba(243, 244, 246, 0.5)' }}
              contentStyle={{
                background: 'white',
                borderRadius: '0.5rem',
                border: '1px solid #e5e7eb',
              }}
            />
            <Bar
              dataKey="Today"
              fill={COLORS.today}
              radius={[4, 4, 0, 0]}
              barSize={40}
            />
            <Bar
              dataKey="Yesterday"
              fill={COLORS.yesterday}
              radius={[4, 4, 0, 0]}
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}