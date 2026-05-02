export default function ChatPage({ params }: { params: { channelId: string } }) {
  return (
    <div className="flex flex-col h-full">
      <header className="border-b border-slate-800 p-4">
        <h2 className="text-xl font-semibold text-white capitalize"># {params.channelId}</h2>
      </header>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Messages will go here */}
        <div className="text-center text-slate-500 mt-10">
          Start of the #{params.channelId} channel.
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-800">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Type a message or task..." 
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-electric-blue focus:ring-1 focus:ring-electric-blue"
          />
        </div>
      </div>
    </div>
  );
}
