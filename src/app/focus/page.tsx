export default function FocusPage() {
  return (
    <div className="p-6 h-full flex flex-col max-w-3xl mx-auto w-full">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white">My Focus</h2>
        <p className="text-slate-400">Your personalized daily task list</p>
      </header>
      
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-800 font-medium text-slate-300">
          Today
        </div>
        <div className="p-4 space-y-4">
           {/* Task list will go here */}
           <div className="text-center text-slate-500 py-8">
            You're all caught up for today!
           </div>
        </div>
      </div>
    </div>
  );
}
