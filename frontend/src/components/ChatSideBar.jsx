import React from "react";

const chats = [
  { id: 1, name: "John Doe", lastMessage: "Hey, how are you?" },
  { id: 2, name: "Jane Smith", lastMessage: "Let’s meet tomorrow!" },
  { id: 3, name: "AI Bot", lastMessage: "Here’s your response..." },
];

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-white text-gray-900 flex flex-col border-r border-gray-200 shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">Chats</h2>
        <button className="text-blue-600 hover:text-blue-800 text-2xl leading-none">+</button>
      </div>

      {/* Search Bar */}
      <div className="p-3">
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-gray-100 text-gray-700 text-sm px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition"
          >
            <h3 className="text-sm font-medium text-gray-900">{chat.name}</h3>
            <p className="text-xs text-gray-500 truncate">{chat.lastMessage}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 text-sm text-gray-500">
        <p>
          Logged in as <span className="text-blue-600 font-medium">You</span>
        </p>
      </div>
    </div>
  );
}
