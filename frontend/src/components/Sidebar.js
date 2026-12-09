import React from 'react';

const Sidebar = () => {
  // Placeholder chat history items
  const chatHistory = [
    { id: 1, title: 'Spring AI Architecture Overview', active: true },
    { id: 2, title: 'Vector Database Integration', active: false },
    { id: 3, title: 'REST & SSE Streaming Controller', active: false },
    { id: 4, title: 'RAG Pipeline with PDF Parsing', active: false },
    { id: 5, title: 'Model Evaluation & Fine-tuning', active: false },
  ];

  return (
    <aside className="w-64 bg-gray-50 text-gray-900 border-r border-gray-200 shadow-sm flex flex-col h-screen">
      {/* Sidebar Header / Brand */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
            AI
          </div>
          <div>
            <h1 className="font-semibold text-base text-gray-900 leading-tight">AI Chatbot</h1>
            <p className="text-xs text-gray-500">Workspace</p>
          </div>
        </div>

        {/* New Chat Button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition shadow-sm"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>
      </div>

      {/* Chat History Section */}
      <div className="flex-1 overflow-y-auto p-3">
        <p className="px-2 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
          Chat History
        </p>
        <ul className="space-y-1">
          {chatHistory.map((chat) => (
            <li key={chat.id}>
              <button
                type="button"
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm flex items-center gap-2.5 transition truncate ${
                  chat.active
                    ? 'bg-gray-200 text-gray-900 font-medium shadow-xs'
                    : 'text-gray-600 hover:bg-gray-200/60 hover:text-gray-900'
                }`}
              >
                <svg
                  className="w-4 h-4 text-gray-400 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className="truncate">{chat.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* User / Settings Footer Placeholder */}
      <div className="p-3 border-t border-gray-200">
        <div className="flex items-center gap-3 px-2 py-1.5 rounded-lg text-sm text-gray-700">
          <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center font-semibold text-xs">
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 text-xs truncate">Current User</p>
            <p className="text-gray-500 text-[11px] truncate">user@example.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
