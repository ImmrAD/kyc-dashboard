"use client";

import React, { useState } from 'react';
import { Rocket, Cog, User, ShieldCheck, PauseCircle, Hourglass } from 'lucide-react';
import TabGroup from '@/../components/ui/TabGroup';

const statusData = {
  Today: {
    Individual: [
      { icon: Rocket, title: 'KYC Initiated', count: 234, color: 'text-blue-600' },
      { icon: Cog, title: 'Under Process', count: 45, color: 'text-orange-500' },
      { icon: User, title: 'Registered', count: 350, color: 'text-sky-500' },
      { icon: ShieldCheck, title: 'Validated', count: 654, color: 'text-green-500' },
      { icon: PauseCircle, title: 'Hold', count: 269, color: 'text-cyan-500' },
      { icon: Hourglass, title: 'Docs Pending', count: 100, color: 'text-red-500' },
    ],
    'Non Individual': [
      { icon: Rocket, title: 'KYC Initiated', count: 150, color: 'text-blue-600' },
      { icon: Cog, title: 'Under Process', count: 25, color: 'text-orange-500' },
      { icon: User, title: 'Registered', count: 200, color: 'text-sky-500' },
      { icon: ShieldCheck, title: 'Validated', count: 450, color: 'text-green-500' },
      { icon: PauseCircle, title: 'Hold', count: 150, color: 'text-cyan-500' },
      { icon: Hourglass, title: 'Docs Pending', count: 50, color: 'text-red-500' },
    ],
  },
 
  Yesterday: {
     Individual: [
        { icon: Rocket, title: 'KYC Initiated', count: 274, color: 'text-blue-600' },
      { icon: Cog, title: 'Under Process', count: 35, color: 'text-orange-500' },
      { icon: User, title: 'Registered', count: 390, color: 'text-sky-500' },
      { icon: ShieldCheck, title: 'Validated', count: 254, color: 'text-green-500' },
      { icon: PauseCircle, title: 'Hold', count: 259, color: 'text-cyan-500' },
      { icon: Hourglass, title: 'Docs Pending', count: 102, color: 'text-red-500' },
     ],
     'Non Individual': [
         { icon: Rocket, title: 'KYC Initiated', count: 120, color: 'text-blue-600' },
      { icon: Cog, title: 'Under Process', count: 55, color: 'text-orange-500' },
      { icon: User, title: 'Registered', count: 220, color: 'text-sky-500' },
      { icon: ShieldCheck, title: 'Validated', count: 455, color: 'text-green-500' },
      { icon: PauseCircle, title: 'Hold', count: 130, color: 'text-cyan-500' },
      { icon: Hourglass, title: 'Docs Pending', count: 60, color: 'text-red-500' },
     ]
  }
};


export default function KycStatusGrid() {
  const [timeTab, setTimeTab] = useState('Today');
  const [viewTab, setViewTab] = useState('Individual');

  const currentData = statusData[timeTab as keyof typeof statusData]?.[viewTab as keyof typeof statusData['Today']] || [];

  return (
    <div className="bg-white -mt-6 rounded-b-xl">
      {/* Local Tab Controls */}
      <div className="flex justify-between bg-gray-100 mx-4 rounded-full items-center mb-6">
        <TabGroup
          tabs={['Today', 'Yesterday']}
          selectedTab={timeTab}
          setSelectedTab={setTimeTab}
        />
        <TabGroup
          tabs={['Individual', 'Non Individual']}
          selectedTab={viewTab}
          setSelectedTab={setViewTab}
        />
      </div>

      {/* Grid of Status Items */}
      <div className="grid grid-cols-6 gap-4  text-center">
        {currentData.map((item) => (
          <div key={item.title} className="flex flex-col items-center justify-start p-2">
            <item.icon className={`h-7 w-7 mb-3 ${item.color}`} strokeWidth={2} />
            <p className="text-xs text-gray-500 font-medium whitespace-nowrap">{item.title}</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">{item.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}