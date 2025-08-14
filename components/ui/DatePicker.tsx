// /components/ui/DatePicker.tsx
"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css"; // Imports the default calendar styles

export function DatePicker({ date, setDate }: {
  date?: Date;
  setDate: (date?: Date) => void;
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  // A simple way to handle clicks outside the component to close it
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-[180px] h-10 px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <div className="flex items-center text-gray-700">
          <CalendarIcon className="mr-2 h-4 w-4 text-gray-500" />
          {date ? format(date, "d MMM yyyy") : <span>Pick a date</span>}
        </div>
        <ChevronDown className="h-4 w-4 text-gray-500" />
      </button>
      {isOpen && (
        <div className="absolute z-10 top-full right-0 mt-2 bg-white border rounded-md shadow-lg">
          <DayPicker
            mode="single"
            selected={date}
            onSelect={(selectedDate) => {
              setDate(selectedDate);
              setIsOpen(false);
            }}
            initialFocus
          />
        </div>
      )}
    </div>
  );
}