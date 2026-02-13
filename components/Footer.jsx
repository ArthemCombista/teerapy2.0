import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 py-12 px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0">
          <h2 className="serif text-xl tracking-[0.3em] font-bold">TEERAPY.</h2>
        </div>
        
        <div className="flex space-x-8 text-[10px] uppercase tracking-widest text-zinc-500">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Shipping</a>
          <a href="#" className="hover:text-white transition">Terms</a>
        </div>
      </div>
      
      <div className="mt-10 pt-6 border-t border-zinc-950 text-center">
        <p className="text-[9px] text-zinc-700 tracking-[0.5em] uppercase">
          © 2026 TEERAPY CLOTHING. ALL RIGHTS RESERVED. | BUILT FOR KINGS.
        </p>
      </div>
    </footer>
  );
}