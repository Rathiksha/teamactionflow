export default function TaskBoard() {
  return (
    <div className="p-6 h-full flex flex-col">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white">Task Board</h2>
      </header>
      
      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        {/* To Do Column */}
        <div className="w-80 flex-shrink-0 bg-slate-900 rounded-xl flex flex-col">
          <div className="p-3 border-b border-slate-800 font-semibold text-slate-300">
            To Do
          </div>
          <div className="p-3 flex-1 overflow-y-auto space-y-3">
            {/* Task Card Placeholder */}
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 hover:border-slate-600 cursor-pointer">
              <h4 className="font-medium text-white mb-2">Setup Firebase</h4>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-400">Today</span>
                <div className="w-6 h-6 rounded-full bg-electric-blue flex items-center justify-center text-xs font-bold">
                  U
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* In Progress Column */}
        <div className="w-80 flex-shrink-0 bg-slate-900 rounded-xl flex flex-col">
          <div className="p-3 border-b border-slate-800 font-semibold text-slate-300">
            In Progress
          </div>
          <div className="p-3 flex-1 overflow-y-auto space-y-3">
            
          </div>
        </div>
        
        {/* Done Column */}
        <div className="w-80 flex-shrink-0 bg-slate-900 rounded-xl flex flex-col">
          <div className="p-3 border-b border-slate-800 font-semibold text-slate-300">
            Done
          </div>
          <div className="p-3 flex-1 overflow-y-auto space-y-3">
            
          </div>
        </div>
      </div>
    </div>
  );
}
