import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, MessageCircle, Calendar, GraduationCap } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "계정 만들기",
    description: "학생 또는 선생님으로 간단히 가입하세요. 프로필을 작성하고 목표를 설정합니다.",
  },
  {
    number: "02",
    icon: MessageCircle,
    title: "채팅방 생성",
    description: "선생님과 학생이 매칭되면 자동으로 채팅방이 생성됩니다. 실시간으로 소통을 시작하세요.",
  },
  {
    number: "03",
    icon: Calendar,
    title: "수업 예약",
    description: "캘린더에서 원하는 시간을 선택하고 수업을 예약합니다. 자동 알림으로 놓치지 않습니다.",
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "학습 시작",
    description: "예약된 시간에 맞춰 수업을 진행하고, 지속적으로 채팅으로 연습하며 영어 실력을 향상시킵니다.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            이용 방법
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            4단계로 시작하는 영어 학습 여정
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <Card className="h-full border-2 hover:shadow-xl transition-all duration-300 hover:border-blue-200 bg-white hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                        {step.number}
                      </div>
                      <div className="bg-blue-100 p-3 rounded-lg shadow-md">
                        <Icon className="w-7 h-7 text-blue-600" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <div className="w-8 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

