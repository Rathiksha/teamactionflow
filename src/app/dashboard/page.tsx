export default function DashboardPage() {
  return (
    <div className="p-6 h-full flex flex-col">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white">Team Dashboard</h2>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold text-white mb-4">Workload Meter</h3>
          {/* Workload charts will go here */}
        </div>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold text-white mb-4">Project Health</h3>
          {/* Health indicators will go here */}
        </div>
      </div>
    </div>
  );
}
