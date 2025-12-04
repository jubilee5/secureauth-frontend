// src/components/Sidebar.tsx
import React from "react";
import { Link } from "react-router-dom";

const NavItem: React.FC<{ to?: string; icon?: React.ReactNode; label: string; active?: boolean }> = ({ to = "#", icon, label, active }) => {
  return (
    <Link to={to} className={`flex items-center gap-3 px-4 py-3 rounded-lg ${active ? "bg-slate-100 font-semibold" : "hover:bg-slate-50"} text-sm`}>
      <div className="w-7 h-7 flex items-center justify-center rounded-md bg-white shadow-sm">{icon}</div>
      <span>{label}</span>
    </Link>
  );
};

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:w-64 lg:w-72 bg-white border-r">
      <div className="h-16 flex items-center px-6">
        <div className="text-2xl font-extrabold">SecureAuth</div>
      </div>

      <div className="px-4 py-6">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
          <div className="w-12 h-12 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">J</div>
          <div>
            <div className="text-sm font-semibold">Jubilee Sharma</div>
            <div className="text-xs text-slate-500">jubi@example.com</div>
          </div>
        </div>

        <nav className="mt-6 flex flex-col gap-2">
          <NavItem to="/dashboard" label="Dashboard" active icon={<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M3 13h8V3H3v10zM3 21h8v-6H3v6zM13 21h8V11h-8v10zM13 3v6h8V3h-8z" fill="#4b5563"/></svg>} />
          <NavItem to="/users" label="Users" icon={<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 12a5 5 0 100-10 5 5 0 000 10zm-9 9a9 9 0 0118 0H3z" fill="#4b5563"/></svg>} />
          <NavItem to="/audit" label="Audit logs" icon={<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M3 5h18v2H3zM3 11h18v2H3zM3 17h18v2H3z" fill="#4b5563"/></svg>} />
          <NavItem to="/settings" label="Settings" icon={<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 8a4 4 0 100 8 4 4 0 000-8zM2 12a10 10 0 0118.32-6.36" stroke="#4b5563" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>} />
          <NavItem to="/help" label="Help" icon={<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zM12 7a3 3 0 013 3c0 2-3 3-3 5" stroke="#4b5563" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>} />
        </nav>
      </div>

      <div className="mt-auto px-4 py-6">
        <button className="w-full text-left px-4 py-3 rounded-lg border border-gray-100 text-sm">Sign out</button>
      </div>
    </aside>
  );
}
