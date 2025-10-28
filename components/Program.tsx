
import React, { useState } from 'react';

type Zone = '웰컴존' | '뮤직존' | '힙존' | '힐링존' | '푸드존' | '레포츠존';

const zoneDetails: Record<Zone, { description: string, programs: string[] }> = {
    '웰컴존': {
        description: '축제의 시작을 알리는 환영의 공간입니다.',
        programs: ['광복 80년·북구 80년 기념 야외 사진전', 'LED 영상 전시']
    },
    '뮤직존': {
        description: '금호강의 바람과 함께하는 감미로운 음악의 향연!',
        programs: ['개막/폐막 콘서트', '금호강 가요제', '북구 프린지 공연', '생활문화 버스킹']
    },
    '힙존': {
        description: '모두가 함께 어울려 즐기는 신나는 참여의 장!',
        programs: ['떼춤·떼창 퍼포먼스', '가면 무도회 댄스', '특화 놀이터 (편백, 모래, 그린)']
    },
    '힐링존': {
        description: '강변에서 즐기는 여유롭고 평화로운 시간.',
        programs: ['강멍놀이터', '강변도서관', '어린이 그림 그리기 대회', '기관 홍보·체험 부스']
    },
    '푸드존': {
        description: '지역의 맛과 멋이 가득한 먹거리 장터!',
        programs: ['나루터식당', '푸드트럭', '북구 23개 동 화합의 부스']
    },
    '레포츠존': {
        description: '금호강에서 즐기는 짜릿한 수상 레포츠 체험!',
        programs: ['요트 승선 체험', 'RC요트 체험']
    },
};

const Program: React.FC = () => {
  const [activeZone, setActiveZone] = useState<Zone>('뮤직존');

  return (
    <section id="program" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">다채로운 테마존</h2>
          <p className="mt-4 text-lg text-gray-600">취향따라 골라 즐기는 6개의 테마 공간</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8">
          {Object.keys(zoneDetails).map((zone) => (
            <button
              key={zone}
              onClick={() => setActiveZone(zone as Zone)}
              className={`px-4 py-2 md:px-6 md:py-3 font-semibold rounded-full transition-all duration-300 ${
                activeZone === zone
                  ? 'bg-teal-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-teal-100'
              }`}
            >
              {zone}
            </button>
          ))}
        </div>
        
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 min-h-[20rem] flex flex-col justify-center items-center text-center">
            <h3 className="text-2xl font-bold text-teal-700 mb-4">{activeZone}</h3>
            <p className="text-gray-600 text-lg mb-6">{zoneDetails[activeZone].description}</p>
            <ul className="list-disc list-inside text-left space-y-2">
                {zoneDetails[activeZone].programs.map((program, index) => (
                    <li key={index} className="text-gray-700">{program}</li>
                ))}
            </ul>
        </div>
      </div>
    </section>
  );
};

export default Program;
