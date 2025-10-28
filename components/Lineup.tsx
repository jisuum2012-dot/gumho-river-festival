
import React from 'react';

interface Artist {
  name: string;
  description: string;
  imageUrl: string;
}

const openingArtists: Artist[] = [
  { name: '강혜정', description: '소프라노', imageUrl: 'https://picsum.photos/400/400?random=11' },
  { name: '고성현', description: '바리톤', imageUrl: 'https://picsum.photos/400/400?random=12' },
  { name: '양지은', description: '가수', imageUrl: 'https://picsum.photos/400/400?random=13' },
];

const closingArtists: Artist[] = [
  { name: '뮤지', description: '가수', imageUrl: 'https://picsum.photos/400/400?random=14' },
  { name: '크라잉넛', description: '밴드', imageUrl: 'https://picsum.photos/400/400?random=15' },
];

const ArtistCard: React.FC<{ artist: Artist }> = ({ artist }) => (
  <div className="group relative overflow-hidden rounded-lg shadow-lg">
    <img src={artist.imageUrl} alt={artist.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
    <div className="absolute bottom-0 left-0 p-6">
      <h3 className="text-2xl font-bold text-white">{artist.name}</h3>
      <p className="text-teal-300">{artist.description}</p>
    </div>
  </div>
);

const Lineup: React.FC = () => {
  return (
    <section id="lineup" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">콘서트 출연진</h2>
          <p className="mt-4 text-lg text-gray-600">축제의 밤을 화려하게 수놓을 아티스트들을 소개합니다.</p>
        </div>
        
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-teal-700">개막 콘서트</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {openingArtists.map((artist) => (
              <ArtistCard key={artist.name} artist={artist} />
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-teal-700">폐막 콘서트</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:w-2/3 lg:w-2/3 mx-auto">
            {closingArtists.map((artist) => (
              <ArtistCard key={artist.name} artist={artist} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lineup;
