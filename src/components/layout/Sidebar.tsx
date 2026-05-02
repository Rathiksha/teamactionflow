"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { db, auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { 
  MessageSquare, 
  LayoutDashboard, 
  CheckSquare, 
  Presentation, 
  CalendarRange,
  Zap,
  ChevronDown,
  ChevronRight,
  Bot,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  UserCircle,
  Settings,
  Moon,
  LogOut
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Counters State
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [openTasks, setOpenTasks] = useState(0);
  const [myFocusTasks, setMyFocusTasks] = useState(0);

  // Firestore Listeners for Counters
  useEffect(() => {
    if (!user) return;

    // 1. Listen for open tasks overall
    const tasksQuery = query(collection(db, "tasks"), where("status", "!=", "done"));
    const unsubTasks = onSnapshot(tasksQuery, (snapshot) => {
      setOpenTasks(snapshot.size);
      
      // Calculate my focus tasks (assigned to me, not done)
      // We do this client side from the same snapshot to save reads, or use a separate query
      let myTasksCount = 0;
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data.assigneeId === user.uid) {
          myTasksCount++;
        }
      });
      setMyFocusTasks(myTasksCount);
    });

    // 2. Listen for "unread" messages (for MVP, let's just count total messages today, or all messages)
    // To properly do unread, we'd need a lastReadTimestamp. We will just show total messages for the general channel as an example.
    const msgsQuery = query(collection(db, "messages"), where("channelId", "==", "general"));
    const unsubMsgs = onSnapshot(msgsQuery, (snapshot) => {
      setUnreadMessages(snapshot.size); // Temporary implementation for MVP
    });

    return () => {
      unsubTasks();
      unsubMsgs();
    };
  }, [user]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, badge: null, badgeColor: "" },
    { 
      name: "Chat", 
      href: "/chat/general", 
      icon: MessageSquare, 
      badge: unreadMessages > 0 ? unreadMessages.toString() : null, 
      badgeColor: "bg-red-500/10 text-red-500 border-red-500/20" 
    },
    { 
      name: "Task Board", 
      href: "/tasks", 
      icon: CheckSquare, 
      badge: openTasks > 0 ? openTasks.toString() : null, 
      badgeColor: "bg-amber-500/10 text-amber-500 border-amber-500/20" 
    },
    { 
      name: "My Focus", 
      href: "/focus", 
      icon: CalendarRange, 
      badge: myFocusTasks > 0 ? myFocusTasks.toString() : null, 
      badgeColor: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20" 
    },
    { name: "Meetings", href: "/meetings", icon: Presentation, badge: null, badgeColor: "" },
    { name: "AI Standup", href: "/standup", icon: Bot, badge: "New", badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
    { name: "Smart Search", href: "/search", icon: Search, badge: null, badgeColor: "" },
  ];

  return (
    <div className={`bg-[#0A0F1E] border-r border-slate-800/60 h-screen flex flex-col transition-all duration-300 relative ${collapsed ? 'w-20' : 'w-64'}`}>
      
      {/* Top Section */}
      <div className="p-4 flex flex-col gap-4">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20">
            <Zap className="w-5 h-5 text-white fill-white" />
          </div>
          {!collapsed && (
            <h1 className="text-xl font-bold text-white tracking-tight truncate">
              ActionFlow
            </h1>
          )}
        </div>
        
        {!collapsed && (
          <button className="flex items-center justify-between w-full px-3 py-2 bg-slate-800/40 hover:bg-slate-800/80 border border-slate-700/50 rounded-lg transition-colors group">
            <div className="flex flex-col items-start truncate">
              <span className="text-xs text-slate-400 font-medium">Workspace</span>
              <span className="text-sm text-slate-200 font-semibold truncate">Engineering Team</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
          </button>
        )}
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) || (pathname === '/' && item.href === '/dashboard');
          
          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`
                group flex items-center justify-between px-3 py-2.5 rounded-xl transition-all duration-200 relative
                ${isActive 
                  ? "bg-indigo-500/10 text-indigo-400 font-medium" 
                  : "text-slate-400 hover:bg-indigo-500/5 hover:text-slate-200"
                }
              `}
              title={collapsed ? item.name : undefined}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-indigo-500 rounded-r-full" />
              )}
              
              <div className="flex items-center gap-3 truncate">
                <item.icon className={`w-5 h-5 shrink-0 transition-colors ${isActive ? "text-indigo-400" : "text-slate-400 group-hover:text-indigo-400/80"}`} />
                {!collapsed && (
                  <span className={`truncate ${isActive ? "text-indigo-100" : ""}`}>{item.name}</span>
                )}
              </div>

              {!collapsed && item.badge && (
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      
      {/* Bottom Section */}
      <div className="p-3 border-t border-slate-800/60 flex flex-col gap-2">
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-auto mb-2"
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>

        <div className="relative">
          {/* Profile Dropdown */}
          {showProfileMenu && !collapsed && (
            <div className="absolute bottom-full left-0 w-full mb-2 bg-slate-900 border border-slate-700/80 rounded-xl shadow-xl shadow-black/50 overflow-hidden z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="p-1">
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                  <UserCircle className="w-4 h-4" /> View Profile
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                  <Settings className="w-4 h-4" /> Settings
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <Moon className="w-4 h-4" /> Theme
                  </div>
                  <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">Dark</span>
                </button>
                <div className="h-px bg-slate-800/80 my-1"></div>
                <button 
                  onClick={handleSignOut}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}

          {/* User Card */}
          <button 
            onClick={() => !collapsed && setShowProfileMenu(!showProfileMenu)}
            className={`w-full flex items-center gap-3 p-2 rounded-xl transition-colors text-left
              ${showProfileMenu ? "bg-slate-800/80" : "hover:bg-slate-800/50"}
              ${collapsed ? "justify-center" : ""}
            `}
          >
            {user?.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || "User"} className="w-9 h-9 rounded-full bg-slate-800 shrink-0 ring-2 ring-slate-800" />
            ) : (
              <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 ring-2 ring-slate-800">
                <span className="text-sm font-bold text-white">
                  {user?.displayName ? user.displayName.charAt(0).toUpperCase() : user?.email?.charAt(0).toUpperCase() || "U"}
                </span>
              </div>
            )}
            
            {!collapsed && (
              <div className="flex-1 min-w-0 flex items-center justify-between">
                <div className="flex flex-col min-w-0 pr-2">
                  <span className="text-sm font-semibold text-white truncate">
                    {user?.displayName || "Anonymous User"}
                  </span>
                  <span className="text-xs text-slate-400 truncate">
                    {user?.email || "No email provided"}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${showProfileMenu ? "-rotate-90" : ""}`} />
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
