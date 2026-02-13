import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart, Settings } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-64 border-r border-zinc-800 bg-black flex flex-col p-6 space-y-8">
      <div className="text-yellow-600 font-bold tracking-tighter text-xl serif">TEERAPY ADMIN</div>
      <nav className="flex flex-col space-y-2">
        <NavItem to="/admin/dashboard" icon={<LayoutDashboard size={18}/>} label="Dashboard" />
        <NavItem to="/admin/users" icon={<Users size={18}/>} label="Users" />
        <NavItem to="/admin/reports" icon={<BarChart size={18}/>} label="Reports" />
        <NavItem to="/admin/settings" icon={<Settings size={18}/>} label="Settings" />
      </nav>
      <Link to="/" className="mt-auto text-xs text-zinc-500 hover:text-white uppercase tracking-widest">Store Front ↗</Link>
    </div>
  );
}

const NavItem = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center space-x-3 p-3 text-zinc-400 hover:bg-zinc-900 hover:text-yellow-500 transition rounded">
    {icon} <span className="text-sm font-medium">{label}</span>
  </Link>
);