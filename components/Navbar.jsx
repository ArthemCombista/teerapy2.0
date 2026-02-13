import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, LogOut } from 'lucide-react';

export default function Navbar({ onLogout }) {
  return (
    <nav className="flex justify-between items-center px-10 py-8 bg-black border-b border-zinc-900">
      <div className="text-2xl font-bold tracking-[0.4em] font-serif text-white">TEERAPY.</div>
      
      <div className="hidden md:flex space-x-12 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
        <Link to="/" className="hover:text-white transition">Home</Link>
        <Link to="/shop" className="hover:text-white transition">Shop</Link>
        <Link to="/about" className="hover:text-white transition">About</Link>
        <Link to="/admin/dashboard" className="text-yellow-700 hover:text-yellow-500 transition">Admin</Link>
      </div>

      <div className="flex items-center space-x-6 text-zinc-400">
        <Search size={18} className="cursor-pointer hover:text-white" />
        <ShoppingBag size={18} className="cursor-pointer hover:text-white" />
        {/* The Logout Button */}
        <button 
          onClick={onLogout}
          className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-red-800 hover:text-red-500 transition"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
}