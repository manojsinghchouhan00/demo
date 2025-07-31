import React from "react";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";

const messages = [
    { id: 1, text: "Hi there!", sender: "other", timestamp: "10:00 AM" },
    { id: 2, text: "Hello! How can I help you?", sender: "me", timestamp: "10:01 AM" },
    { id: 3, text: "I have a question about your product.", sender: "other", timestamp: "10:02 AM" },
    { id: 4, text: "I have a question about your product.", sender: "other", timestamp: "10:02 AM" },
    { id: 5, text: "I have a question about your product.", sender: "other", timestamp: "10:02 AM" },
    { id: 6, text: "I have a question about your product.", sender: "other", timestamp: "10:02 AM" },
];

const ChatWindow = () => {
    return (
        <div className="w-full max-w-md h-[600px] bg-white rounded-lg shadow-md flex flex-col">
            {/* Header */}
            <div className="px-4 py-3 bg-blue-600 text-white font-semibold rounded-t-lg">
                Chat with Support
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2">
                {messages.map((msg) => (
                    <MessageBubble key={msg.id} {...msg} />
                ))}
            </div>

            {/* Input */}
            <MessageInput />
        </div>
    );
};

export default ChatWindow;
