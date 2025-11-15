"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Teacher {
  id: string;
  name: string;
  country: string;
  rating: number;
  specialties: string[];
  avatar?: string;
}

interface TeacherSelectorProps {
  teachers?: Teacher[];
  selectedTeacherId: string | null;
  onTeacherSelect: (teacherId: string) => void;
}

const mockTeachers: Teacher[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    country: "미국",
    rating: 4.9,
    specialties: ["비즈니스 영어", "회화"],
  },
  {
    id: "2",
    name: "James Wilson",
    country: "영국",
    rating: 4.8,
    specialties: ["IELTS", "문법"],
  },
  {
    id: "3",
    name: "Emma Brown",
    country: "캐나다",
    rating: 5.0,
    specialties: ["일상 회화", "발음"],
  },
];

export function TeacherSelector({
  teachers = mockTeachers,
  selectedTeacherId,
  onTeacherSelect,
}: TeacherSelectorProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">선생님 선택</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {teachers.map((teacher) => (
          <Card
            key={teacher.id}
            className={cn(
              "cursor-pointer transition-all hover:shadow-lg border-2",
              selectedTeacherId === teacher.id
                ? "border-blue-600 shadow-lg"
                : "border-gray-200"
            )}
            onClick={() => onTeacherSelect(teacher.id)}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-lg mb-1">{teacher.name}</h4>
                  <p className="text-sm text-gray-600 flex items-center">
                    <span className="mr-1">🌍</span>
                    {teacher.country}
                  </p>
                </div>
                {selectedTeacherId === teacher.id && (
                  <div className="bg-blue-600 rounded-full p-1.5 shadow-md">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <div className="flex items-center mb-4">
                <span className="text-yellow-500 mr-1 text-lg">★</span>
                <span className="font-bold text-lg">{teacher.rating}</span>
                <span className="text-gray-400 text-sm ml-1">/ 5.0</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {teacher.specialties.map((specialty, index) => (
                  <span
                    key={index}
                    className="text-xs bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full font-medium"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

