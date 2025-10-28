
import React from 'react';

const galleryImages = [
  'https://picsum.photos/600/400?random=21',
  'https://picsum.photos/600/400?random=22',
  'https://picsum.photos/600/400?random=23',
  'https://picsum.photos/600/400?random=24',
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">축제 갤러리</h2>
          <p className="mt-4 text-lg text-gray-600">영상과 사진으로 미리 만나는 축제의 생생한 현장</p>
        </div>

        <div className="mb-12">
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-2xl mx-auto max-w-4xl">
            <iframe 
              src="https://www.youtube.com/embed/J1GSGTCAGL4" 
              title="2025 금호강바람소리길축제 걷고, 듣고, 즐기는 가을 힐링 여행!" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg">
              <img src={src} alt={`Festival scene ${index + 1}`} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
