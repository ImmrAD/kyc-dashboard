import { UserCheck, FileCheck2 } from 'lucide-react';
import React from 'react';
const StatRow = ({ icon: Icon, title, stats, total }: {
  icon: React.ElementType;
  title: string;
  stats: string[];
  total: number;
}) => {
  return (
    <div className="flex items-center p-10 -mt-20 justify-between">
      <div className="flex items-center">
        <div className="bg-gray-100 p-3 rounded-lg mr-4">
          <Icon className="h-6 w-6 text-gray-600" />
        </div>
        <div>
          <p className="font-semibold text-gray-700">{title}</p>
          <div className="flex items-center gap-x-3 flex-wrap text-xs text-gray-500">
            {stats.map((stat, index) => (
              <React.Fragment key={index}>
                <span>{stat}</span>
                {index < stats.length - 1 && <span className="text-gray-300">|</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-800">
        {total}
      </div>
    </div>
  );
};

export default function PanStats() {
  const statsData = {
    solicited: {
      total: 956,
      stats: ["400 KFin KRA", "256 With Image"],
    },
    received: {
      total: 320,
      stats: ["300 KFin KRA", "100 With Image", "20 Without Image"],
    },
  };

  return (
    <div className="bg-white mt-20 rounded-xl space-y-6">
      <StatRow
        icon={UserCheck}
        title="No. Of PANs Solicited"
        stats={statsData.solicited.stats}
        total={statsData.solicited.total}
      />
      <StatRow
        icon={FileCheck2}
        title="Data Received"
        stats={statsData.received.stats}
        total={statsData.received.total}
      />
    </div>
  );
}