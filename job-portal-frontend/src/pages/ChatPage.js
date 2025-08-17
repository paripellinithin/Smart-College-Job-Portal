
import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getChatResponse } from '../features/chat/chatSlice';
import { Send, Bot, User } from 'lucide-react';
import Spinner from '../components/ui/Spinner';

const ChatPage = () => {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();
    const { messages, loading } = useSelector(state => state.chat);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };
    useEffect(scrollToBottom, [messages]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        dispatch(getChatResponse(input));
        setInput('');
    };

    return (
        <div className="flex flex-col h-[calc(100vh-12rem)] max-w-3xl mx-auto bg-white rounded-lg shadow-md border">
            <h1 className="text-xl font-bold p-4 border-b">Chat with VJ-Bot</h1>
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                        {msg.sender === 'bot' && <div className="p-2 bg-blue-500 text-white rounded-full"><Bot size={20}/></div>}
                        <div className={`p-3 rounded-lg max-w-md ${msg.sender === 'user' ? 'bg-gray-200' : 'bg-blue-50'}`}>{msg.text}</div>
                        {msg.sender === 'user' && <div className="p-2 bg-gray-600 text-white rounded-full"><User size={20}/></div>}
                    </div>
                ))}
                {loading && (<div className="flex items-start gap-3"><div className="p-2 bg-blue-500 text-white rounded-full"><Bot size={20}/></div><div className="p-3 rounded-lg bg-blue-50"><Spinner size="h-5 w-5"/></div></div>)}
                <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSubmit} className="p-4 border-t flex items-center">
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about resumes, interviews, etc..." className="flex-1 p-2 border rounded-l-md" />
                <button type="submit" disabled={loading} className="p-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 disabled:bg-gray-400"><Send /></button>
            </form>
        </div>
    );
};
export default ChatPage;


 