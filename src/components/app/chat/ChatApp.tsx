import { useState } from 'react';
import { Search, Plus, MoreVertical, Send, Paperclip } from 'lucide-react';

interface Message {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  avatar?: string;
}

interface Channel {
  id: string;
  name: string;
  unread?: number;
}

interface DirectMessage {
  id: string;
  name: string;
  online?: boolean;
  unread?: number;
}

const channels: Channel[] = [
  { id: 'general', name: 'general' },
  { id: 'engineering', name: 'engineering', unread: 3 },
  { id: 'design', name: 'design' },
  { id: 'marketing', name: 'marketing' },
];

const directMessages: DirectMessage[] = [
  { id: 'sarah', name: 'Sarah Chen', online: true, unread: 1 },
  { id: 'mark', name: 'Mark Johnson', online: true },
  { id: 'emily', name: 'Emily Rodriguez', online: false },
  { id: 'alex', name: 'Alex Kumar', online: true },
];

const messages: Message[] = [
  {
    id: '1',
    author: 'Sarah Chen',
    content: 'Hey everyone, just pushed the latest updates to staging',
    timestamp: '10:23 AM',
  },
  {
    id: '2',
    author: 'Mark Johnson',
    content: 'Great! I\'ll test those out now',
    timestamp: '10:25 AM',
  },
  {
    id: '3',
    author: 'Sarah Chen',
    content: 'Thanks! Let me know if you find any issues',
    timestamp: '10:26 AM',
  },
  {
    id: '4',
    author: 'Emily Rodriguez',
    content: 'Looks good from the design side too',
    timestamp: '10:28 AM',
  },
];

export function ChatApp() {
  const [selectedChannel, setSelectedChannel] = useState<Channel>(channels[0]);
  const [messageInput, setMessageInput] = useState('');
  const [isDM, setIsDM] = useState(false);

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      setMessageInput('');
    }
  };

  return (
    <div className="h-full flex bg-white">
      {/* Sidebar */}
      <div className="w-72 border-r border-gray-200 flex flex-col overflow-hidden bg-gray-50">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-lg font-semibold text-gray-900">laura.ai</h1>
            <button className="p-1 hover:bg-gray-200 rounded transition-colors">
              <Plus size={20} strokeWidth={1.5} className="text-gray-600" />
            </button>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded hover:border-gray-400 transition-colors">
            <Search size={16} strokeWidth={1.5} className="text-gray-600" />
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 outline-none text-sm bg-transparent"
            />
          </div>
        </div>

        {/* Channels */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-3">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Channels</p>
            <div className="space-y-1">
              {channels.map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => {
                    setSelectedChannel(channel);
                    setIsDM(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm rounded transition-colors hover:bg-gray-200 ${
                    selectedChannel.id === channel.id && !isDM ? 'bg-gray-200 font-semibold text-gray-900' : 'text-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>#{channel.name}</span>
                    {channel.unread && (
                      <span className="text-xs font-semibold text-gray-600 bg-white px-2 py-0.5 rounded-full">
                        {channel.unread}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Direct Messages */}
          <div className="p-3 mt-2 border-t border-gray-300">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Direct Messages</p>
            <div className="space-y-1">
              {directMessages.map((dm) => (
                <button
                  key={dm.id}
                  className="w-full text-left px-3 py-2 text-sm rounded transition-colors hover:bg-gray-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${dm.online ? 'bg-green-500' : 'bg-gray-400'}`} />
                      <span className="text-gray-700">{dm.name}</span>
                    </div>
                    {dm.unread && (
                      <span className="text-xs font-semibold text-gray-600 bg-white px-2 py-0.5 rounded-full">
                        {dm.unread}
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Channel header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">#{selectedChannel.name}</h2>
            <p className="text-xs text-gray-500 mt-1">12 members • 1.2K messages</p>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded transition-colors">
            <MoreVertical size={20} strokeWidth={1.5} className="text-gray-600" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="flex gap-3">
              <div className="w-10 h-10 rounded border border-gray-300 flex-shrink-0" />
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <p className="font-semibold text-sm text-gray-900">{message.author}</p>
                  <p className="text-xs text-gray-500">{message.timestamp}</p>
                </div>
                <p className="text-sm text-gray-700 mt-1">{message.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message input */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex items-end gap-2">
            <button className="p-2 hover:bg-gray-100 rounded transition-colors flex-shrink-0">
              <Paperclip size={18} strokeWidth={1.5} className="text-gray-600" />
            </button>
            <input
              type="text"
              placeholder="Message #general"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 px-4 py-2 border border-gray-300 rounded text-sm outline-none hover:border-gray-400 focus:border-gray-500 transition-colors"
            />
            <button
              onClick={handleSendMessage}
              className="p-2 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
            >
              <Send size={18} strokeWidth={1.5} className="text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
