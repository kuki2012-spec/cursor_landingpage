"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/booking/calendar";
import { TimeSlotSelector } from "@/components/booking/time-slot-selector";
import { TeacherSelector } from "@/components/booking/teacher-selector";
import { Calendar as CalendarIcon, Clock, User, CheckCircle2 } from "lucide-react";

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedTeacherId, setSelectedTeacherId] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedDate && selectedTime && selectedTeacherId) {
      setIsSubmitted(true);
      // 여기에 실제 API 호출 로직을 추가할 수 있습니다
      console.log({
        date: selectedDate,
        time: selectedTime,
        teacherId: selectedTeacherId,
        notes,
      });
    }
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <Navigation />
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              예약이 완료되었습니다!
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              예약 확인 이메일을 보내드렸습니다.
              <br />
              예약된 시간에 맞춰 수업에 참여해주세요.
            </p>
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8 text-left">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CalendarIcon className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">날짜</p>
                    <p className="font-semibold">
                      {selectedDate
                        ? `${selectedDate.getFullYear()}년 ${
                            selectedDate.getMonth() + 1
                          }월 ${selectedDate.getDate()}일`
                        : ""}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">시간</p>
                    <p className="font-semibold">{selectedTime}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">선생님</p>
                    <p className="font-semibold">선택된 선생님</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => {
                  setIsSubmitted(false);
                  setSelectedDate(null);
                  setSelectedTime(null);
                  setSelectedTeacherId(null);
                  setNotes("");
                }}
                variant="outline"
                size="lg"
              >
                새 예약하기
              </Button>
              <Button
                onClick={() => (window.location.href = "/")}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                홈으로 가기
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              수업 예약하기
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              원하는 날짜와 시간을 선택하여 수업을 예약하세요
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* 좌측: 캘린더 및 시간 선택 */}
              <div className="lg:col-span-2 space-y-8">
                <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <CalendarIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <span>날짜 선택</span>
                    </CardTitle>
                    <CardDescription>
                      수업을 받고 싶은 날짜를 선택하세요
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Calendar
                      selectedDate={selectedDate}
                      onDateSelect={setSelectedDate}
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="bg-purple-100 p-2 rounded-lg">
                        <Clock className="w-5 h-5 text-purple-600" />
                      </div>
                      <span>시간 선택</span>
                    </CardTitle>
                    <CardDescription>
                      선택한 날짜의 가능한 시간대를 선택하세요
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TimeSlotSelector
                      selectedTime={selectedTime}
                      onTimeSelect={setSelectedTime}
                      date={selectedDate}
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <span>선생님 선택</span>
                    </CardTitle>
                    <CardDescription>
                      원하는 선생님을 선택하세요
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TeacherSelector
                      selectedTeacherId={selectedTeacherId}
                      onTeacherSelect={setSelectedTeacherId}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* 우측: 예약 요약 및 메모 */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24 border-2 shadow-lg bg-white">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-t-lg">
                    <CardTitle className="text-xl font-bold">예약 요약</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                    <div className="space-y-4">
                      <div>
                        <Label className="text-sm text-gray-600">날짜</Label>
                        <p className="font-semibold mt-1">
                          {selectedDate
                            ? `${selectedDate.getFullYear()}년 ${
                                selectedDate.getMonth() + 1
                              }월 ${selectedDate.getDate()}일`
                            : "선택 안 됨"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">시간</Label>
                        <p className="font-semibold mt-1">
                          {selectedTime || "선택 안 됨"}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">선생님</Label>
                        <p className="font-semibold mt-1">
                          {selectedTeacherId ? "선택됨" : "선택 안 됨"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="notes">메모 (선택사항)</Label>
                      <textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="선생님께 전달할 메시지를 입력하세요..."
                        className="mt-2 w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                      disabled={!selectedDate || !selectedTime || !selectedTeacherId}
                    >
                      예약 확정하기
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </main>
  );
}

