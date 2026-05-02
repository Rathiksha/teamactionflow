export default function MeetingsPage() {
  return (
    <div className="p-6 h-full flex flex-col max-w-4xl mx-auto w-full">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-white">Meeting Importer</h2>
        <p className="text-slate-400">Paste transcript to auto-extract tasks</p>
      </header>
      
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col gap-4">
        <textarea 
          className="w-full h-64 bg-slate-950 border border-slate-700 rounded-lg p-4 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue resize-none"
          placeholder="Paste meeting transcript here..."
        />
        <div className="flex justify-end">
          <button className="bg-electric-blue hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
            Process Transcript
          </button>
        </div>
      </div>
    </div>
  );
}
