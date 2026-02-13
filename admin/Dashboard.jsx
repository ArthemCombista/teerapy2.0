import React from 'react';
import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Revenue', value: '$54,230', icon: <DollarSign size={20}/>, change: '+12.5%' },
    { label: 'Active Users', value: '1,204', icon: <Users size={20}/>, change: '+3.2%' },
    { label: 'Total Orders', value: '432', icon: <ShoppingCart size={20}/>, change: '+18.4%' },
    { label: 'Conversion Rate', value: '3.4%', icon: <TrendingUp size={20}/>, change: '+0.5%' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h1 className="serif text-3xl mb-2">Executive Overview</h1>
        <p className="text-zinc-500 text-sm italic">Analytics for the Teerapy Legacy</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-black border border-zinc-800 p-6 rounded-sm shadow-xl hover:border-yellow-900 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-zinc-900 text-yellow-500 rounded-sm">
                {stat.icon}
              </div>
              <span className="text-green-500 text-xs font-bold">{stat.change}</span>
            </div>
            <p className="text-zinc-500 text-[10px] uppercase tracking-widest">{stat.label}</p>
            <p className="text-2xl font-serif mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-black border border-zinc-800 p-6 rounded-sm">
          <h3 className="serif text-xl mb-6">Recent Transactions</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="text-xs uppercase text-zinc-600 border-b border-zinc-800">
                <tr>
                  <th className="pb-3">Order ID</th>
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Product</th>
                  <th className="pb-3 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {[1021, 1022, 1023, 1024].map((id) => (
                  <tr key={id} className="hover:bg-zinc-950 transition-colors">
                    <td className="py-4 font-mono">#TRP-{id}</td>
                    <td className="py-4">Alexander Rex</td>
                    <td className="py-4 italic">Onyx Street Tee</td>
                    <td className="py-4 text-right text-white">$85.00</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Inventory Alert Sidebar */}
        <div className="bg-[#0A0A0A] border border-zinc-800 p-6 rounded-sm">
          <h3 className="serif text-xl mb-6">Stock Alerts</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center border-l-2 border-yellow-600 pl-4">
              <div>
                <p className="text-sm text-white">Legacy Hoodie (Gold)</p>
                <p className="text-xs text-zinc-500">Only 2 items left</p>
              </div>
              <button className="text-[10px] text-yellow-600 uppercase font-bold">Refill</button>
            </div>
            <div className="flex justify-between items-center border-l-2 border-zinc-800 pl-4">
              <div>
                <p className="text-sm text-white">Shadow Joggers</p>
                <p className="text-xs text-zinc-500">Stock: 14</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}