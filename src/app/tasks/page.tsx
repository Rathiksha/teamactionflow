"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, addDoc, doc, updateDoc, serverTimestamp } from "firebase/firestore";
import { Plus, X, Calendar, User, AlignLeft } from "lucide-react";

interface Task {
  id: string;
  title: string;
  status: string;
  assigneeId: string;
  deadline?: string;
  priority?: string;
  sourceMessageId?: string;
}

export default function TaskBoard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Task Form State
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [deadline, setDeadline] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch tasks in real-time
  useEffect(() => {
    const q = query(collection(db, "tasks"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData: Task[] = [];
      snapshot.forEach((doc) => {
        tasksData.push({ id: doc.id, ...doc.data() } as Task);
      });
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !user) return;
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "tasks"), {
        title,
        assigneeId: assignee || user.uid, // Default to self if empty
        creatorId: user.uid,
        deadline: deadline || null,
        status: "todo",
        priority: "medium",
        createdAt: serverTimestamp()
      });
      setIsModalOpen(false);
      setTitle("");
      setAssignee("");
      setDeadline("");
    } catch (error) {
      console.error("Error creating task:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "tasks", taskId), {
        status: newStatus
      });
    } catch (error) {
      console.error("Error updating task status:", error);
    }
  };

  const columns = [
    { id: "todo", title: "To Do", color: "border-slate-700" },
    { id: "in_progress", title: "In Progress", color: "border-indigo-500/50" },
    { id: "done", title: "Done", color: "border-emerald-500/50" }
  ];

  return (
    <div className="p-8 h-full flex flex-col bg-slate-950">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-1">Task Board</h2>
          <p className="text-slate-400">Manage and track your team's action items.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl flex items-center gap-2 font-medium shadow-lg shadow-indigo-500/20 transition-all focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-950"
        >
          <Plus className="w-5 h-5" />
          <span>New Task</span>
        </button>
      </header>
      
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {columns.map(col => {
          const columnTasks = tasks.filter(t => t.status === col.id || (col.id === 'todo' && !['in_progress', 'done'].includes(t.status)));
          
          return (
            <div key={col.id} className="w-[340px] flex-shrink-0 bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
              <div className={`p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900`}>
                <h3 className="font-semibold text-slate-200">{col.title}</h3>
                <span className="bg-slate-800 text-slate-400 text-xs font-bold px-2.5 py-1 rounded-full">
                  {columnTasks.length}
                </span>
              </div>
              
              <div className="p-4 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                {columnTasks.map(task => (
                  <div key={task.id} className={`bg-slate-800/80 p-5 rounded-xl border border-slate-700 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 cursor-pointer transition-all group`}>
                    
                    <div className="flex items-start justify-between mb-3 gap-2">
                      <h4 className="font-medium text-slate-200 leading-tight group-hover:text-indigo-300 transition-colors">
                        {task.title}
                      </h4>
                    </div>

                    {task.sourceMessageId && (
                      <span className="inline-flex items-center gap-1 text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded mb-3">
                        <SparklesIcon className="w-3 h-3" /> AI Generated
                      </span>
                    )}

                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-700/50">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm ring-2 ring-slate-800" title={task.assigneeId}>
                          {task.assigneeId ? task.assigneeId.charAt(0).toUpperCase() : "?"}
                        </div>
                        {task.deadline && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                          </div>
                        )}
                      </div>
                      
                      {/* Simple status mover for MVP */}
                      <select 
                        value={task.status}
                        onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-slate-900 border border-slate-700 text-slate-300 text-xs rounded px-2 py-1 outline-none"
                      >
                        <option value="todo">To Do</option>
                        <option value="in_progress">Doing</option>
                        <option value="done">Done</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Manual Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#0A0F1E] border border-slate-800 rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">Create New Task</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors bg-slate-800 hover:bg-slate-700 p-1.5 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5 flex items-center gap-2">
                  <AlignLeft className="w-4 h-4" /> Task Title
                </label>
                <input 
                  type="text" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="e.g. Update the database schema"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5 flex items-center gap-2">
                  <User className="w-4 h-4" /> Assignee ID / Email
                </label>
                <input 
                  type="text" 
                  value={assignee}
                  onChange={(e) => setAssignee(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder={`Leave blank to assign to yourself`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1.5 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Deadline (Optional)
                </label>
                <input 
                  type="date" 
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all [color-scheme:dark]"
                />
              </div>
              
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={isSubmitting || !title}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/25 transition-all"
                >
                  {isSubmitting ? "Creating..." : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper icon component for AI generated tag
function SparklesIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  );
}
