import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Clock, Video, Shield, Star, Zap } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "실시간 채팅",
    description: "선생님과 학생이 실시간으로 메시지를 주고받으며 영어를 연습할 수 있습니다. 언제든지 질문하고 피드백을 받아보세요.",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Clock,
    title: "스마트 예약 시스템",
    description: "캘린더를 통해 원하는 시간에 수업을 예약하세요. 선생님의 일정을 확인하고 자동으로 알림을 받을 수 있습니다.",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    icon: Video,
    title: "화상 수업 지원",
    description: "채팅뿐만 아니라 화상 통화로 더욱 생생한 수업을 경험하세요. 화면 공유 기능으로 자료를 함께 볼 수 있습니다.",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Shield,
    title: "안전한 환경",
    description: "모든 선생님은 검증 과정을 거치며, 안전하고 신뢰할 수 있는 학습 환경을 제공합니다.",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Star,
    title: "개인 맞춤 수업",
    description: "각 학생의 레벨과 목표에 맞춘 개인화된 수업을 제공합니다. 학습 진도와 성과를 추적할 수 있습니다.",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
  {
    icon: Zap,
    title: "빠른 매칭",
    description: "원하는 선생님을 빠르게 찾고 연결할 수 있습니다. 다양한 선생님 중에서 선택하여 최적의 학습 파트너를 만나보세요.",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            강력한 기능들
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            영어 학습을 위한 모든 것이 한 곳에
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="border-2 hover:shadow-xl transition-all duration-300 hover:border-blue-200 hover:-translate-y-1 bg-white"
              >
                <CardHeader>
                  <div className={`${feature.bgColor} w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                    <Icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

