import React from 'react';
import { Download, TrendingUp, DollarSign, Package } from 'lucide-react';

export default function Reports() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="font-serif text-3xl text-white uppercase tracking-tighter">Sales Reports</h1>
        <button className="flex items-center space-x-2 border border-zinc-800 px-4 py-2 text-zinc-400 text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-900 transition">
          <Download size={14}/> <span>Export PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-zinc-950 border border-zinc-900 p-8">
          <div className="flex justify-between mb-6">
            <h3 className="font-serif text-lg text-white">Monthly Revenue</h3>
            <TrendingUp size={20} className="text-yellow-600"/>
          </div>
          <p className="text-4xl font-serif text-white mb-2">$142,500.00</p>
          <p className="text-zinc-500 text-xs uppercase tracking-widest">+15% vs Last Month</p>
        </div>

        <div className="bg-zinc-950 border border-zinc-900 p-8">
          <div className="flex justify-between mb-6">
            <h3 className="font-serif text-lg text-white">Top Selling Product</h3>
            <Package size={20} className="text-yellow-600"/>
          </div>
          <p className="text-2xl font-serif text-white mb-2 uppercase tracking-tighter italic">Teerapy Clothing</p>
          <p className="text-zinc-500 text-xs uppercase tracking-widest">842 Units Sold</p>
        </div>
      </div>

      <div className="bg-black border border-zinc-900 p-8">
        <h3 className="font-serif text-lg text-white mb-6 uppercase tracking-widest">Revenue Forecast</h3>
        <div className="h-32 flex items-end space-x-2">
          {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
            <div key={i} className="flex-1 bg-yellow-600 hover:bg-yellow-500 transition-all duration-500" style={{height: `${h}%`}}></div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-[10px] text-zinc-600 uppercase tracking-widest">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
        </div>
      </div>
    </div>
  );
}