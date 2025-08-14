import { Search, Bell, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';
import React from 'react';

export default function Navbar() {
  const currentDate = format(new Date(), 'MMMM d, yyyy');

  return (
    <header className="flex items-center justify-between h-20 bg-white  px-8">
      <div>
        <h1 className="text-xl font-bold">Dashboard</h1>
      </div>
      <div className="hidden md:block"></div>
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search Intermediaries"
            className="w-64 pl-12 pr-4 py-2.5 rounded-lg border bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button type="button" className="p-2 rounded-full hover:bg-gray-100">
          <Bell className="h-5 w-5 text-gray-600" />
        </button>
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40?u=madhukumar"
            alt="Madhu Kumar"
            className="h-10 w-10 rounded-full"
          />
          <div className="text-left">
            <p className="font-semibold text-gray-800">Madhu Kumar</p>
            <p className="text-sm text-gray-500">{currentDate}</p>
          </div>
          <ChevronDown className="h-5 w-5 text-gray-500" />
        </div>

      </div>
    </header>
  );
}