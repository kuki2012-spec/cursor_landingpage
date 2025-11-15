"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { User, GraduationCap, Check } from "lucide-react";
import { useState } from "react";

const studentFeatures = [
  "원어민 선생님과 1:1 수업",
  "실시간 채팅 및 화상 통화",
  "개인 맞춤 학습 계획",
  "수업 기록 및 피드백",
  "유연한 예약 시스템",
];

const teacherFeatures = [
  "전 세계 학생과 연결",
  "유연한 수업 일정 관리",
  "수업료 직접 설정",
  "학생 평가 및 피드백 시스템",
  "수익 관리 대시보드",
];

export function Register() {
  const [selectedTab, setSelectedTab] = useState("student");

  return (
    <section id="register" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            지금 시작하세요
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            학생이든 선생님이든, 영어 학습의 새로운 경험을 시작하세요
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 h-14">
            <TabsTrigger value="student" className="text-base">
              <User className="w-5 h-5 mr-2" />
              학생으로 등록
            </TabsTrigger>
            <TabsTrigger value="teacher" className="text-base">
              <GraduationCap className="w-5 h-5 mr-2" />
              선생님으로 등록
            </TabsTrigger>
          </TabsList>

          <TabsContent value="student">
            <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
              <CardHeader className="text-center pb-8">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <User className="w-10 h-10 text-blue-600" />
                </div>
                <CardTitle className="text-3xl mb-2 font-bold">학생 등록</CardTitle>
                <CardDescription className="text-lg">
                  영어를 배우고 싶은 모든 분들을 환영합니다
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {studentFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors">
                      <div className="bg-blue-600 rounded-full p-1.5 mt-0.5 shadow-md">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700 text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  학생으로 가입하기
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="teacher">
            <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
              <CardHeader className="text-center pb-8">
                <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                  <GraduationCap className="w-10 h-10 text-purple-600" />
                </div>
                <CardTitle className="text-3xl mb-2 font-bold">선생님 등록</CardTitle>
                <CardDescription className="text-lg">
                  원어민 선생님으로 등록하여 학생들을 가르치세요
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {teacherFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-purple-50 transition-colors">
                      <div className="bg-purple-600 rounded-full p-1.5 mt-0.5 shadow-md">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700 text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-lg py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  선생님으로 가입하기
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

