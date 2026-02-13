import React from 'react';
import { MoreVertical, Shield, User } from 'lucide-react';

export default function Users() {
  const users = [
    { id: 1, name: "Alexander Rex", email: "alex@teerapy.com", status: "Active", role: "Customer" },
    { id: 2, name: "Marcus Aurelius", email: "marcus@rome.com", status: "Active", role: "Admin" },
    { id: 3, name: "Jordan Smith", email: "jordan@gmail.com", status: "Inactive", role: "Customer" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="font-serif text-3xl text-white uppercase tracking-tighter">User Management</h1>
        <button className="bg-yellow-600 px-4 py-2 text-black text-[10px] font-bold uppercase tracking-widest">Add New User</button>
      </div>

      <div className="bg-black border border-zinc-900 rounded-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#0A0A0A] text-zinc-500 uppercase text-[10px] tracking-widest border-b border-zinc-900">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-900">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-zinc-950 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-yellow-600 text-xs">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-medium">{user.name}</p>
                      <p className="text-zinc-500 text-xs">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="flex items-center text-zinc-400">
                    {user.role === 'Admin' ? <Shield size={14} className="mr-2 text-yellow-600"/> : <User size={14} className="mr-2"/>}
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${user.status === 'Active' ? 'bg-green-900/20 text-green-500' : 'bg-red-900/20 text-red-500'}`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-zinc-600 hover:text-white"><MoreVertical size={16}/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}