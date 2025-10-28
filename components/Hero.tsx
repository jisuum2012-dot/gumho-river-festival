
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/1920/1080?random=1&blur=2')` }}>
      <div className="absolute inset-0 bg-black bg-opacity-40" />
      <div className="relative h-full flex flex-col justify-center items-center text-white text-center px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          2025 금호강 바람소리길 축제
        </h1>
        <p className="text-lg md:text-2xl font-semibold" style={{ textShadow: '1px 1px 6px rgba(0,0,0,0.7)' }}>
          걷고, 듣고, 즐기는 가을 힐링 여행!
        </p>
      </div>
    </section>
  );
};

export default Hero;
