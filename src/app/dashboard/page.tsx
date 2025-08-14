"use client";

import { useState } from 'react';
import TotalKycStats from '@/../components/dashboard/TotalKycStats';
import KycComparisonChart from '@/../components/dashboard/KycComparisonChart';
import KycStatusGrid from '@/../components/dashboard/KycStatusGrid';
import CategoriesProgress from '@/../components/dashboard/CategoriesProgress';
import SolicitedChart from '@/../components/dashboard/SolicitedChart';
import PanStats from '@/../components/dashboard/PanStats';
import TabGroup from '@/../components/ui/TabGroup';
import { DatePicker } from '@/../components/ui/DatePicker';


const mockData = {
    totalKycs: 3456,
    newKyc: { count: 3000, change: 12 },
    modifiedKyc: { count: 456, change: -10, myKra: 400, interop: 56 },
};

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState('Today');
  const [categoryView, setCategoryView] = useState('Individual');
  const [date, setDate] = useState<Date | undefined>(new Date()); 

  return (
    <div className="space-y-6 "> 
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Axis MF</h1>
          <p className="text-sm text-gray-500">Home &gt; Dashboard</p>
        </div>
        <div className="flex items-center gap-2">
          <TabGroup
            tabs={['Today', 'This Month', 'Custom']}
            selectedTab={timeRange}
            setSelectedTab={setTimeRange}
          />
          {timeRange === 'Custom' && (
            <DatePicker date={date} setDate={setDate} />
          )}
        </div>
      </div>
     
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-6">
            <TotalKycStats data={mockData} />
            <KycComparisonChart />
            <KycStatusGrid />
        </div>

        <div className="space-y-6">
            <CategoriesProgress selectedView={categoryView} setView={setCategoryView} />
            <SolicitedChart />
            <PanStats />
        </div>
      </div>
    </div>
  );
}