
import React from 'react';

const landmarks = [
  {
    title: 'Suspension Bridge',
    location: 'Lower Manair Dam',
    image: 'https://picsum.photos/seed/bridge1/600/400',
    description: 'Iconic suspension bridge over Lower Manair Dam, a modern engineering marvel.'
  },
  {
    title: 'Elgandal Fort',
    location: 'Elgandal',
    image: 'https://picsum.photos/seed/fort1/600/400',
    description: 'Historical hill fort with beautiful architecture and panoramic views.'
  },
  {
    title: 'Lower Manair Dam',
    location: 'Karimnagar Outskirts',
    image: 'https://picsum.photos/seed/dam1/600/400',
    description: 'A massive water reservoir offering beautiful sunset views and boating.'
  },
  {
    title: 'Ujwala Park',
    location: 'Near LMD',
    image: 'https://picsum.photos/seed/park1/600/400',
    description: 'Serene public park perfect for leisure walks during the conference evenings.'
  }
];

export const LandmarkGallery: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {landmarks.map((landmark, idx) => (
        <div 
          key={idx} 
          className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col"
        >
          <div className="h-48 overflow-hidden relative">
            <img 
              src={landmark.image} 
              alt={landmark.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-slate-800">
              {landmark.location}
            </div>
          </div>
          <div className="p-6 space-y-2 flex-grow">
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
              {landmark.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {landmark.description}
            </p>
          </div>
          <div className="h-1 w-0 group-hover:w-full bg-teal-500 transition-all duration-500"></div>
        </div>
      ))}
    </div>
  );
};
