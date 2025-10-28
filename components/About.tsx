
import React from 'react';
import { LeafIcon, UsersIcon, HeartIcon } from './icons/FeatureIcons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
    <div className="flex justify-center items-center mb-4 text-teal-500">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);


const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">대구 북구를 대표하는 문화 축제</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            금호강의 아름다운 자연을 배경으로 지역 주민과 함께 만들어가는 참여형 축제입니다.
            다양한 세대가 어우러져 즐거운 추억을 만들 수 있는 다채로운 프로그램이 준비되어 있습니다.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<LeafIcon />}
              title="친환경 축제"
              description="다회용기 사용, 폐현수막 재활용 등을 실천하며 자연과 함께하는 지속가능한 축제를 지향합니다."
            />
            <FeatureCard 
              icon={<UsersIcon />}
              title="주민참여형 축제"
              description="생활문화동아리 공연부터 떼춤, 떼창까지, 지역 주민이 주인공이 되어 함께 만들어갑니다."
            />
            <FeatureCard
              icon={<HeartIcon />}
              title="전 세대 힐링 축제"
              description="놀이, 음악, 휴식, 음식이 가득한 테마 공간에서 온 가족이 함께 즐기고 힐링하는 시간을 선사합니다."
            />
        </div>
      </div>
    </section>
  );
};

export default About;
