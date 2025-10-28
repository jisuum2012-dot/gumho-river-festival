
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold mb-2">금호강 바람소리길 축제</h3>
        <p className="mb-4">주최/주관: (재)행복북구문화재단</p>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="http://www.hbcf.or.kr/" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">행복북구문화재단</a>
          <a href="https://www.buk.daegu.kr/index.do?menu_id=00000275" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition-colors">대구 북구청 문화체육관광</a>
        </div>
        <p className="text-sm text-gray-400">
          축제의 세부 일정 및 프로그램은 매년 변동될 수 있습니다. <br/>
          정확한 정보는 공식 홈페이지를 통해 확인하는 것이 좋습니다.
        </p>
        <p className="text-xs text-gray-500 mt-6">
          &copy; {new Date().getFullYear()} Haengbok Buk-gu Cultural Foundation. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
