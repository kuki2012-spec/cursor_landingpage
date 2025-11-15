"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TimeSlot {
  time: string;
  available: boolean;
}

interface TimeSlotSelectorProps {
  selectedTime: string | null;
  onTimeSelect: (time: string) => void;
  date: Date | null;
}

const timeSlots: TimeSlot[] = [
  { time: "09:00", available: true },
  { time: "10:00", available: true },
  { time: "11:00", available: true },
  { time: "12:00", available: true },
  { time: "13:00", available: true },
  { time: "14:00", available: true },
  { time: "15:00", available: true },
  { time: "16:00", available: true },
  { time: "17:00", available: true },
  { time: "18:00", available: true },
  { time: "19:00", available: true },
  { time: "20:00", available: true },
];

export function TimeSlotSelector({ selectedTime, onTimeSelect, date }: TimeSlotSelectorProps) {
  if (!date) {
    return (
      <div className="text-center text-gray-500 py-8">
        먼저 날짜를 선택해주세요
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">
        시간 선택
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {timeSlots.map((slot) => (
          <Button
            key={slot.time}
            variant={selectedTime === slot.time ? "default" : "outline"}
            onClick={() => slot.available && onTimeSelect(slot.time)}
            disabled={!slot.available}
            className={cn(
              "h-12",
              selectedTime === slot.time &&
                "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700",
              !slot.available && "opacity-50 cursor-not-allowed"
            )}
          >
            {slot.time}
          </Button>
        ))}
      </div>
    </div>
  );
}

