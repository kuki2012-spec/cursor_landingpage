import { Button } from "@/components/ui/button";
import { MessageCircle, Calendar, Users, Globe } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
      {/* 배경 장식 요소 */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent leading-tight">
            영어를 배우는
            <br />
            새로운 방법
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            원어민 선생님과 실시간 채팅으로 소통하고, 
            <br className="hidden md:block" />
            편리하게 수업을 예약하세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-lg px-8 py-6 h-auto shadow-lg hover:shadow-xl transition-all duration-300"
              >
                수업 예약하기
              </Button>
            </Link>
            <Link href="#register">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-300 text-lg px-8 py-6 h-auto hover:bg-gray-50 shadow-md hover:shadow-lg transition-all duration-300"
              >
                회원가입하기
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center p-6 rounded-xl bg-white/60 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-blue-100 p-4 rounded-full mb-3 shadow-inner">
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">실시간 채팅</h3>
              <p className="text-sm text-gray-600">언제든지 소통</p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-xl bg-white/60 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-purple-100 p-4 rounded-full mb-3 shadow-inner">
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">수업 예약</h3>
              <p className="text-sm text-gray-600">간편한 스케줄링</p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-xl bg-white/60 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-blue-100 p-4 rounded-full mb-3 shadow-inner">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">원어민 선생님</h3>
              <p className="text-sm text-gray-600">검증된 전문가</p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-xl bg-white/60 backdrop-blur-sm shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="bg-purple-100 p-4 rounded-full mb-3 shadow-inner">
                <Globe className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">글로벌 커뮤니티</h3>
              <p className="text-sm text-gray-600">전 세계 연결</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

