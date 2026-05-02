import Link from "next/link";
import { MessageSquare, LayoutDashboard, CheckSquare, Presentation, CalendarRange } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-navy-900 border-r border-slate-800 h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-soft-white flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-electric-blue flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          Teamactionflow
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <LayoutDashboard className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link href="/chat/general" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <MessageSquare className="w-5 h-5" />
          <span>Chat</span>
        </Link>
        <Link href="/tasks" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <CheckSquare className="w-5 h-5" />
          <span>Task Board</span>
        </Link>
        <Link href="/focus" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <CalendarRange className="w-5 h-5" />
          <span>My Focus</span>
        </Link>
        <Link href="/meetings" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <Presentation className="w-5 h-5" />
          <span>Meetings</span>
        </Link>
      </nav>
      
      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
            <span className="text-sm font-medium">U</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">User</p>
            <p className="text-xs text-slate-400 truncate">user@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
