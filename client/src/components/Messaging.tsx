import { useState, useEffect } from 'react';

interface MessagingProps {
  target?: { id: string, name: string } | null;
}

const Messaging = ({ target }: MessagingProps) => {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // --- MOCK USER SESSION ---
  const CURRENT_USER_ID = "stu_23101532"; 
  const CURRENT_USER_NAME = "Homyra Ananna";
  
  // Decide Chat Mode: If target exists -> Private Chat, Else -> Group Chat
  const isPrivate = !!target;
  const CHAT_ID = isPrivate ? target.id : "proj_group_04";
  const CHAT_TITLE = isPrivate ? `Private Chat with ${target.name}` : "Project Group 04";

  // 1. Fetch Messages on Load or Target Change
  useEffect(() => {
    setLoading(true); // Show loading when switching chats
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Poll faster for demo
    return () => clearInterval(interval);
  }, [target]); // Re-run when target changes

  const fetchMessages = async () => {
    try {
      // Logic: If private, we might need a different query, but for this lab demo
      // we will use the same endpoint. In a real app, you'd filter by conversation ID.
      // Here, we just fetch group messages or 'user' messages.
      
      const queryParam = isPrivate ? `userId=${CURRENT_USER_ID}` : `groupId=${CHAT_ID}`;
      const res = await fetch(`http://localhost:1532/api/messages?${queryParam}`);
      
      const data = await res.json();
      if (data.success) {
        // Simple client-side filter for private messages to show only relevant ones
        let filtered = data.data;
        if (isPrivate) {
            filtered = data.data.filter((m: any) => 
                (m.senderId === CURRENT_USER_ID && m.receiverId === target.id) ||
                (m.senderId === target.id && m.receiverId === CURRENT_USER_ID)
            );
        }
        setMessages(filtered);
      }
      setLoading(false);
    } catch (err) {
      console.error("Failed to load chat", err);
    }
  };

  // 2. Send Message
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const payload = {
      senderId: CURRENT_USER_ID,
      senderName: CURRENT_USER_NAME,
      content: newMessage,
      // If Private, set receiverId. If Group, set groupId.
      ...(isPrivate ? { receiverId: target.id } : { groupId: CHAT_ID })
    };

    try {
      const res = await fetch('http://localhost:1532/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setNewMessage('');
        fetchMessages();
      }
    } catch (err) {
      alert("Failed to send message");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-2xl mx-auto border border-blue-200 rounded-xl shadow-lg overflow-hidden flex flex-col h-[600px] bg-white">
        
        {/* Chat Header */}
        <div className={`p-4 text-white flex justify-between items-center ${isPrivate ? 'bg-indigo-600' : 'bg-blue-600'}`}>
          <div>
            <h2 className="font-bold text-lg">{CHAT_TITLE}</h2>
            <p className="text-xs text-blue-100 opacity-80">
                {isPrivate ? "Direct Message" : "Team Collaboration"}
            </p>
          </div>
          <span className="text-xs bg-white/20 px-2 py-1 rounded">
             {loading ? "Syncing..." : "Live"}
          </span>
        </div>

        {/* Messages Area */}
        <div className="flex-1 bg-slate-50 p-4 overflow-y-auto space-y-4">
          {loading && messages.length === 0 ? (
            <div className="text-center text-slate-400 text-sm mt-10">Loading history...</div>
          ) : messages.length === 0 ? (
            <div className="text-center text-slate-400 text-sm mt-10">
                {isPrivate ? "Start your conversation!" : "No messages yet."}
            </div>
          ) : (
            messages.map((msg) => {
              const isMe = msg.senderId === CURRENT_USER_ID;
              return (
                <div key={msg._id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-xl text-sm shadow-sm ${
                    isMe 
                      ? (isPrivate ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-blue-600 text-white rounded-br-none')
                      : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
                  }`}>
                    <p>{msg.content}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {isMe ? "You" : msg.senderName} • {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder={isPrivate ? `Message ${target?.name}...` : "Type a message to the group..."}
            className="flex-1 p-3 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm"
          />
          <button 
            type="submit"
            className={`px-6 py-2 rounded-lg font-bold text-sm text-white transition ${isPrivate ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            Send
          </button>
        </form>

      </div>
    </div>
  );
};

export default Messaging;