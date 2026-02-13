import React from 'react';
import { Save } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-2xl space-y-8">
      <h1 className="font-serif text-3xl text-white uppercase tracking-tighter">Store Settings</h1>

      <div className="space-y-6 bg-zinc-950 border border-zinc-900 p-8">
        <div className="space-y-4">
          <h3 className="text-yellow-600 text-[10px] font-bold uppercase tracking-[0.3em]">General Identity</h3>
          <div>
            <label className="block text-zinc-500 text-[10px] uppercase mb-2 tracking-widest">Store Name</label>
            <input className="w-full bg-black border border-zinc-800 p-3 text-sm text-white focus:border-yellow-600 outline-none" defaultValue="TEERAPY CLOTHING" />
          </div>
          <div>
            <label className="block text-zinc-500 text-[10px] uppercase mb-2 tracking-widest">Support Email</label>
            <input className="w-full bg-black border border-zinc-800 p-3 text-sm text-white focus:border-yellow-600 outline-none" defaultValue="kings@teerapy.com" />
          </div>
        </div>

        <hr className="border-zinc-900" />

        <div className="space-y-4">
          <h3 className="text-yellow-600 text-[10px] font-bold uppercase tracking-[0.3em]">Preferences</h3>
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm text-white">Maintenance Mode</p>
              <p className="text-xs text-zinc-500">Hide storefront from customers</p>
            </div>
            <div className="w-10 h-5 bg-zinc-800 rounded-full relative cursor-pointer">
              <div className="absolute left-1 top-1 w-3 h-3 bg-zinc-600 rounded-full"></div>
            </div>
          </div>
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm text-white">Order Notifications</p>
              <p className="text-xs text-zinc-500">Receive email for every new sale</p>
            </div>
            <div className="w-10 h-5 bg-yellow-600/20 rounded-full relative cursor-pointer border border-yellow-600">
              <div className="absolute right-1 top-1 w-3 h-3 bg-yellow-600 rounded-full"></div>
            </div>
          </div>
        </div>

        <button className="flex items-center justify-center space-x-2 w-full bg-yellow-600 py-4 text-black font-bold uppercase text-xs tracking-widest hover:bg-yellow-500 transition shadow-xl mt-6">
          <Save size={16}/> <span>Save Changes</span>
        </button>
      </div>
    </div>
  );
}