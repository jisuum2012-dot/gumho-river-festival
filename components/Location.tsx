
import React from 'react';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">오시는 길</h2>
          <p className="mt-4 text-lg text-gray-600">금호강 산격대교 아래에서 만나요!</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-4">주요 장소</h3>
            <p className="text-lg text-gray-700 mb-2">금호강 산격대교 하단 일원 (산격야영장)</p>
            <p className="text-gray-500">대구광역시 북구 산격동</p>
            <div className="mt-6">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=산격야영장"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-700 transition-colors duration-300"
              >
                지도에서 보기
              </a>
            </div>
          </div>
          <div className="w-full h-64 md:h-80 rounded-lg shadow-xl overflow-hidden">
            {/* A static map image could be placed here, or use an iframe for an interactive map */}
             <img src="https://picsum.photos/800/600?random=30" alt="Map placeholder" className="w-full h-full object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
