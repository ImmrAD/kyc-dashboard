import React from 'react';

interface TabGroupProps {
  tabs: string[];
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
  variant?: 'primary' | 'default' | 'underline';
  size?: 'normal' | 'small';
}

export default function TabGroup({
  tabs,
  selectedTab,
  setSelectedTab,
  variant = 'default',
  size = 'normal',
}: TabGroupProps) {
  const pillSizeClass = size === 'small' ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm';
  const underlineSizeClass = size === 'small' ? 'pb-1 text-sm' : 'pb-2 text-base';
  if (variant === 'underline') {
    return (
      <div className="flex items-center gap-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedTab(tab)}
            className={`${underlineSizeClass} font-semibold transition-colors duration-200 focus:outline-none -mb-px ${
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
  const inactiveStyle = "text-gray-600 hover:bg-gray-200";
  const activeStyle = variant === 'primary' 
    ? "bg-blue-600 text-white shadow" 
    : "bg-white text-black shadow-sm"; 

  return (
    <div className="flex items-center bg-gray-100 rounded-full p-1">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setSelectedTab(tab)}
          className={`${pillSizeClass} font-semibold rounded-full transition-colors duration-200 ${
            selectedTab === tab ? activeStyle : inactiveStyle
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}