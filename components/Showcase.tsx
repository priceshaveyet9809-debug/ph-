
import React from 'react';
import { siteContent } from '../siteContent';
import VideoCarousel from './VideoCarousel';

const Showcase: React.FC = () => {
  const { showcase } = siteContent;

  return (
    <section id={showcase.id} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
         <span className="text-rose-500 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">{showcase.header}</span>
         <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">{showcase.title}</h2>
         <p className="text-slate-500 max-w-2xl mx-auto">{showcase.description}</p>
      </div>

      <VideoCarousel 
        title={showcase.longFormTitle} 
        videos={showcase.longVideos} 
        type="long" 
      />
      
      <div className="h-20"></div>

      <VideoCarousel 
        title={showcase.shortFormTitle} 
        videos={showcase.shortVideos} 
        type="short" 
      />
    </section>
  );
};

export default Showcase;
