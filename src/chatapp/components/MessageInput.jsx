import React from "react";

const MessageInput = () => {
  return (
    <div className="p-3 border-t flex items-center space-x-2">
      <input
        type="text"
        placeholder="Type a message..."
        className="flex-1 px-4 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">
        Send
      </button>
    </div>
  );
};

export default MessageInput;
