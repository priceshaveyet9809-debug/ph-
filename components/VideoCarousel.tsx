
import React from 'react';
import { VideoItem } from '../types';
import { ArrowRight } from 'lucide-react';

interface VideoCarouselProps {
  title: string;
  videos: VideoItem[];
  type: 'long' | 'short';
}

const VideoCarousel: React.FC<VideoCarouselProps> = ({ title, videos, type }) => {
  // Triple the videos array to ensure smooth infinite loop
  const displayVideos = [...videos, ...videos, ...videos];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-3xl font-bold text-gray-900">
          {title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500">Showcase</span>
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-rose-500 to-orange-500 mt-4 rounded-full"></div>
      </div>

      <div className="relative group marquee-container">
        <div className={`flex gap-6 px-6 ${type === 'long' ? 'animate-marquee' : 'animate-marquee-fast'}`}>
          {displayVideos.map((video, idx) => (
            <div 
              key={`${video.id}-${idx}`}
              className={`flex-shrink-0 relative overflow-hidden rounded-2xl bg-gray-100 shadow-lg group/item transition-transform duration-500 hover:scale-[1.02] ${
                type === 'long' ? 'w-[400px] aspect-video' : 'w-[250px] aspect-[9/16]'
              }`}
            >
              <iframe
                className="w-full h-full pointer-events-none"
                src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=0&mute=1&controls=0&loop=1&playlist=${video.youtubeId}`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <p className="text-white font-bold text-lg mb-2">{video.title}</p>
                <a 
                  href={`https://youtube.com/watch?v=${video.youtubeId}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-orange-400 text-sm font-semibold flex items-center gap-2 hover:text-orange-300 transition-colors"
                >
                  Watch Full Video <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
