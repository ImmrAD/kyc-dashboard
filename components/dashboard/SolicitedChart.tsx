"use client";

import React, { useState } from 'react';
import { PieChart, Pie, ResponsiveContainer } from 'recharts';
import TabGroup from '@/../components/ui/TabGroup';
import UnderlineTabs from '@/../components/ui/UnderlineTabs';
const chartData = {
  total: 3456,
  solicited: 4000, 
  received: 2800,
  consumed: 2100,
  pending: 700,
};

const COLORS = {
  background: '#eef2ff', 
  solicited: '#dbeafe',  
  received: '#10b981',  
  consumed: '#2563eb',  
  pending: '#ef4444',    
};

const CustomLegend = () => (
  <div className="space-y-4 text-sm">
    <div className="flex items-center">
      <div className="h-2.5 w-2.5 rounded-full bg-blue-200 mr-3" />
      <span className="text-gray-500">No Of PANs Solicited</span>
    </div>
    <div className="flex items-center">
      <div className="h-2.5 w-2.5 rounded-full mr-3" style={{ backgroundColor: COLORS.received }} />
      <span className="text-gray-500">Received</span>
    </div>
    <div className="flex items-center">
      <div className="h-2.5 w-2.5 rounded-full mr-3" style={{ backgroundColor: COLORS.consumed }} />
      <span className="text-gray-500">Consumed</span>
    </div>
    <div className="flex items-center">
      <div className="h-2.5 w-2.5 rounded-full mr-3" style={{ backgroundColor: COLORS.pending }} />
      <span className="text-gray-500">Pending</span>
    </div>
  </div>
);

export default function SolicitedChart() {
  const [solicitedTab, setSolicitedTab] = useState('Solicited');
  const [viewTab, setViewTab] = useState('Individual');
  const receivedEndAngle = 90 + (chartData.received / chartData.solicited) * 360;
  const consumedEndAngle = 90 + (chartData.consumed / chartData.solicited) * 360;
  const pendingEndAngle = 90 + (chartData.pending / chartData.solicited) * 360;

  return (
    <div className="bg-white rounded-t-xl ">
      <div className="flex justify-between p-2 items-center">
        <UnderlineTabs
          tabs={['Solicited', 'Unsolicited']}
          selectedTab={solicitedTab}
          setSelectedTab={setSolicitedTab}
        />
        <TabGroup
          tabs={['Individual', 'Non Individual']}
          selectedTab={viewTab}
          setSelectedTab={setViewTab}
          size="small"
          />
      </div>

    
      <div className="grid grid-cols-3 items-center mt-6">
        <div className="col-span-2 h-40 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={[{ value: 1 }]} dataKey="value" cx="50%" cy="50%" outerRadius={80} innerRadius={70} fill={COLORS.background} isAnimationActive={false} />
              <Pie data={[{ value: 1 }]} dataKey="value" cx="50%" cy="50%" outerRadius={65} innerRadius={55} fill={COLORS.received} startAngle={90} endAngle={receivedEndAngle} cornerRadius={5} />
              <Pie data={[{ value: 1 }]} dataKey="value" cx="50%" cy="50%" outerRadius={50} innerRadius={40} fill={COLORS.consumed} startAngle={90} endAngle={consumedEndAngle} cornerRadius={5} />
              <Pie data={[{ value: 1 }]} dataKey="value" cx="50%" cy="50%" outerRadius={35} innerRadius={25} fill={COLORS.pending} startAngle={90} endAngle={pendingEndAngle} cornerRadius={5} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-gray-500 text-sm">Total</p>
            <p className="text-3xl font-bold text-gray-800">{chartData.total.toLocaleString()}</p>
          </div>
        </div>
        <div className="col-span-1 ">
          <CustomLegend />
        </div>
      </div>
    </div>
  );
}