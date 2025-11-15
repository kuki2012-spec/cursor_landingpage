"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
  unavailableDates?: Date[];
}

export function Calendar({ selectedDate, onDateSelect, unavailableDates = [] }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const monthNames = [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월"
  ];

  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  function isDateUnavailable(date: Date): boolean {
    const dateStr = date.toDateString();
    return unavailableDates.some(
      (unavailableDate) => unavailableDate.toDateString() === dateStr
    );
  }

  function isDatePast(date: Date): boolean {
    return date < today;
  }

  function handleDateClick(day: number) {
    const date = new Date(year, month, day);
    if (!isDatePast(date) && !isDateUnavailable(date)) {
      onDateSelect(date);
    }
  }

  function goToPreviousMonth() {
    setCurrentMonth(new Date(year, month - 1, 1));
  }

  function goToNextMonth() {
    setCurrentMonth(new Date(year, month + 1, 1));
  }

  function isSelected(day: number): boolean {
    if (!selectedDate) return false;
    const date = new Date(year, month, day);
    return date.toDateString() === selectedDate.toDateString();
  }

  function isToday(day: number): boolean {
    const date = new Date(year, month, day);
    return date.toDateString() === today.toDateString();
  }

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day);
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={goToPreviousMonth}
          className="h-8 w-8"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h3 className="text-xl font-semibold">
          {year}년 {monthNames[month]}
        </h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={goToNextMonth}
          className="h-8 w-8"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {dayNames.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-600 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const date = new Date(year, month, day);
          const unavailable = isDateUnavailable(date);
          const past = isDatePast(date);
          const selected = isSelected(day);
          const todayDate = isToday(day);

          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              disabled={past || unavailable}
              className={cn(
                "aspect-square rounded-lg text-sm font-medium transition-colors",
                "hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30",
                selected && "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700",
                !selected && !past && !unavailable && "hover:bg-gray-100",
                todayDate && !selected && "ring-2 ring-blue-500",
                unavailable && "bg-gray-100 text-gray-400"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

