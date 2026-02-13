import React from 'react';
import { Plus } from 'lucide-react';
// Importing your local image
import teerapyImg from '../images/teerapy.jpeg'; 

export default function Home() {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-10 py-10">
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Brand Story */}
        <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
          <div className="space-y-2">
             <div className="flex items-center space-x-2">
                <span className="w-8 h-[1px] bg-yellow-600"></span>
                <h2 className="text-yellow-600 font-medium uppercase tracking-[0.4em] text-[10px]">
                  Exclusive Collection 2026
                </h2>
             </div>
             <h1 className="text-7xl font-bold leading-[1.1] font-serif text-white uppercase">
              Rule the <br/> Streets with <br/> 
              <span className="italic text-yellow-500 underline decoration-1 underline-offset-8">Power</span> & Style
            </h1>
          </div>
          
          <p className="text-zinc-500 max-w-sm leading-relaxed text-sm font-light">
            Premium menswear for the bold and ambitious. Luxury streetwear that commands 
            respect and defines dominance.
          </p>

          <div className="flex space-x-4 pt-4">
            <button className="bg-yellow-600 hover:bg-yellow-500 px-10 py-4 text-black font-bold uppercase text-[10px] tracking-widest transition-all duration-300 transform hover:scale-105">
              Shop Now →
            </button>
            <button className="border border-zinc-700 hover:bg-zinc-900 px-10 py-4 text-white font-bold uppercase text-[10px] tracking-widest transition-all">
              Our Legacy
            </button>
          </div>
        </div>

        {/* Right Side: Product Showcase */}
        <div className="relative animate-in fade-in zoom-in duration-1000">
          {/* Main Image Container */}
          <div className="border border-zinc-900 p-6 bg-[#0a0a0a] relative group shadow-2xl">
            <div className="bg-[#f3f3f3] aspect-[4/5] flex items-center justify-center relative overflow-hidden rounded-sm">
               <img 
                 src={teerapyImg} 
                 alt="Teerapy Clothing Showcase" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 p-2"
               />
               
               {/* Interaction Button */}
               <button className="absolute top-4 right-4 bg-black/80 p-3 rounded-full text-white hover:bg-yellow-600 transition-colors shadow-lg">
                 <Plus size={20} />
               </button>
            </div>
            
            {/* Floating Info Badge */}
            <div className="absolute -bottom-4 -right-4 bg-black border border-yellow-700 p-5 w-48 shadow-2xl z-10">
              <div className="flex justify-between items-start mb-2">
                <p className="text-yellow-500 text-[9px] font-bold uppercase tracking-widest">New Arrival</p>
                <span className="text-zinc-600 text-[8px]">2026</span>
              </div>
              <p className="text-white text-[11px] uppercase font-bold tracking-tighter leading-tight">
                80/MITIDY P <br/> 
                <span className="text-zinc-400 font-normal">Limited Edition-41</span>
              </p>
            </div>

            {/* Subtle Texture Overlay */}
            <div className="absolute inset-0 pointer-events-none border-[1px] border-white/5 m-2"></div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-32 h-32 border-l border-t border-zinc-900 -z-10"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 border-r border-b border-zinc-900 -z-10"></div>
        </div>
      </div>
    </div>
  );
}