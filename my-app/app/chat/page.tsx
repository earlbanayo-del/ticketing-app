export default function ChatPage() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - List of Tickets */}
      <div className="w-1/3 bg-white border-r overflow-y-auto">
        <div className="p-4 border-b font-bold text-xl">My Tickets</div>
        <div className="p-4 hover:bg-blue-50 cursor-pointer border-b">
          <p className="font-semibold text-sm">Ticket #1234 - Login Issue</p>
          <p className="text-xs text-gray-500 truncate">Salamat po sa tulong...</p>
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 bg-white border-b shadow-sm">
          <h2 className="font-bold">Chat with Admin (Ticket #1234)</h2>
        </div>

        {/* Message Area */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {/* Admin Message */}
          <div className="flex justify-start">
            <div className="bg-gray-200 p-3 rounded-lg max-w-xs">
              Hello! Paano ko po kayo matutulungan?
            </div>
          </div>
          {/* User Message */}
          <div className="flex justify-end">
            <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs">
              Hindi po ako makapag-login sa account ko.
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="p-4 bg-white border-t">
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}