"use client"; 

import React from 'react';
import TabGroup from '@/../components/ui/TabGroup';
const ProgressBar = ({ label, value }: { label: string; value: number }) => {
  return (
    <div>
      <p className="text-sm font-medium text-gray-600 mb-1.5">{label}</p>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-500"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};
export default function CategoriesProgress({ selectedView, setView }: {
  selectedView: string;
  setView: (view: string) => void;
}) {
  const progressData = {
    Individual: {
      ri: 75,
      nri: 40,
    },
    'Non Individual': {
      ri: 85,
      nri: 55,
    },
  };
  const currentData = progressData[selectedView as keyof typeof progressData];

  return (
    <div className="bg-white p-6  rounded-xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-gray-800">Categories</h3>
        <TabGroup
          tabs={['Individual', 'Non Individual']}
          selectedTab={selectedView}
          setSelectedTab={setView}
        />
      </div>
      <div className="space-y-5">
        <ProgressBar label="RI" value={currentData.ri} />
        <ProgressBar label="NRI" value={currentData.nri} />
      </div>
    </div>
  );
}
