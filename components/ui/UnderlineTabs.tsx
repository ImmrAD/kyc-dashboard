import React from 'react';

interface UnderlineTabsProps {
  tabs: string[];
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
}

export default function UnderlineTabs({
  tabs,
  selectedTab,
  setSelectedTab,
}: UnderlineTabsProps) {
  return (
    <div className="flex items-center gap-6 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setSelectedTab(tab)}
          className={`pb-2 text-base transition-colors duration-200 focus:outline-none -mb-px ${
            selectedTab === tab
              ? 'text-gray-800 border-b-2 border-gray-800'
              : 'text-gray-400 border-b-2 border-transparent hover:text-gray-600'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}