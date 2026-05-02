"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { CalendarRange, Sparkles, CheckCircle2, Clock } from "lucide-react";

interface Task {
  id: string;
  title: string;
  status: string;
  assigneeId: string;
  deadline?: string;
  priority?: string;
}

export default function MyFocusPage() {
  const { user } = useAuth();
  const [myTasks, setMyTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "tasks"), 
      where("assigneeId", "==", user.uid),
      where("status", "!=", "done")
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData: Task[] = [];
      snapshot.forEach((doc) => {
        tasksData.push({ id: doc.id, ...doc.data() } as Task);
      });
      setMyTasks(tasksData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <div className="p-8 h-full flex flex-col bg-slate-950">
      <header className="mb-8 border-b border-slate-800/60 pb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center">
            <CalendarRange className="w-5 h-5 text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">My Focus</h2>
        </div>
        <p className="text-slate-400 pl-14">Your personalized view of open tasks and commitments.</p>
      </header>
      
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex justify-center mt-20">
            <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : myTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
            <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center ring-1 ring-slate-800">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>
            <p className="text-lg font-medium text-slate-300">You're all caught up!</p>
            <p className="text-sm">No pending tasks assigned to you right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myTasks.map(task => (
              <div key={task.id} className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl hover:border-indigo-500/50 transition-all flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-slate-200 text-lg leading-tight">{task.title}</h3>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider
                    ${task.status === 'in_progress' ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-800 text-slate-400'}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
                
                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-800/60">
                  {task.deadline ? (
                    <div className="flex items-center gap-1.5 text-xs font-medium text-amber-400/80 bg-amber-400/10 px-2 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5" />
                      Due {new Date(task.deadline).toLocaleDateString()}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-500">No deadline set</span>
                  )}
                  
                  <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
