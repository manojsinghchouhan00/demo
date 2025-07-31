import React from "react";

const MessageBubble = ({ text, sender, timestamp }) => {
  const isMe = sender === "me";
  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-xs px-4 py-2 rounded-lg text-sm ${isMe ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"}`}>
        {text}
        <div className="text-[10px] mt-1 text-gray-500 text-right">
          {timestamp}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
