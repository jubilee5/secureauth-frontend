// src/components/Header.tsx
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2 rounded-md hover:bg-slate-100">☰</button>
          <div className="hidden md:block">
            <input placeholder="Search..." className="w-96 px-3 py-2 border border-gray-200 rounded-lg bg-white text-sm" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-4">
            <div className="text-sm text-slate-600">Live</div>
            <div className="relative">
              <button className="w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center">AP</button>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">2</span>
            </div>
            {user && (
              <>
                <div className="text-sm mr-2 text-slate-700 text-right">
                  <div className="font-medium">{user.name}</div>
                  <div className="text-xs text-slate-500">{user.email}</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-medium">
                  {user.name?.split(" ").map(p=>p[0]).slice(0,2).join("")}
                </div>
                <button onClick={() => logout()} className="px-3 py-1 rounded-md border border-gray-200 text-sm hover:bg-slate-50">Logout</button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
