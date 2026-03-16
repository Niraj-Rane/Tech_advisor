import { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

function AIChat() {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'ai',
            content: "Hi! I'm your AI Tech Advisor. Tell me what you're looking for in a smartphone, and I'll help you find the perfect match. You can ask things like:\n\n• \"Best camera phone under $1000\"\n• \"I need great battery life for travel\"\n• \"Something good for gaming\""
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMessage = {
            id: messages.length + 1,
            type: 'user',
            content: input
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = {
                id: messages.length + 2,
                type: 'ai',
                content: `Based on your query "${input}", I'd recommend checking out these options:`,
                recommendations: products.slice(0, 3)
            };
            setMessages(prev => [...prev, aiResponse]);
            setIsTyping(false);
        }, 1500);
    };

    const handleQuickPrompt = (prompt) => {
        setInput(prompt);
    };

    return (
        <div className="min-h-screen bg-background-dark flex">
            {/* Sidebar */}
            <aside className="hidden lg:flex w-64 bg-card-dark border-r border-slate-800 flex-col">
                <div className="p-4 border-b border-slate-800">
                    <button className="w-full flex items-center gap-2 bg-primary/20 text-primary px-4 py-3 rounded-lg font-semibold hover:bg-primary/30">
                        <span className="material-symbols-outlined">add</span>
                        New Chat
                    </button>
                </div>
                <div className="flex-1 p-4">
                    <h4 className="text-xs uppercase text-slate-500 font-semibold mb-3">Recent Chats</h4>
                    <div className="space-y-2">
                        <div className="px-3 py-2 rounded-lg bg-slate-800/50 text-sm text-slate-300 cursor-pointer hover:bg-slate-800">
                            Best camera phones 2024
                        </div>
                        <div className="px-3 py-2 rounded-lg text-sm text-slate-400 cursor-pointer hover:bg-slate-800">
                            Budget phones under $500
                        </div>
                        <div className="px-3 py-2 rounded-lg text-sm text-slate-400 cursor-pointer hover:bg-slate-800">
                            iPhone vs Samsung comparison
                        </div>
                    </div>
                </div>
                <div className="p-4 border-t border-slate-800">
                    <Link to="/products" className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary">
                        <span className="material-symbols-outlined text-sm">shopping_bag</span>
                        Browse Catalog
                    </Link>
                </div>
            </aside>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <header className="bg-card-dark border-b border-slate-800 px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary">smart_toy</span>
                        </div>
                        <div>
                            <h2 className="font-bold text-white">AI Tech Advisor</h2>
                            <p className="text-xs text-slate-400">Powered by TechAdvisor AI v2.0</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="text-slate-400 hover:text-white p-2">
                            <span className="material-symbols-outlined">settings</span>
                        </button>
                        <button className="text-slate-400 hover:text-white p-2">
                            <span className="material-symbols-outlined">more_vert</span>
                        </button>
                    </div>
                </header>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {messages.map(message => (
                        <div key={message.id} className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.type === 'ai' ? 'bg-primary/20' : 'bg-slate-700'
                                }`}>
                                <span className={`material-symbols-outlined text-sm ${message.type === 'ai' ? 'text-primary' : 'text-white'}`}>
                                    {message.type === 'ai' ? 'smart_toy' : 'person'}
                                </span>
                            </div>
                            <div className={`max-w-2xl ${message.type === 'user' ? 'text-right' : ''}`}>
                                <div className={`rounded-2xl px-4 py-3 ${message.type === 'ai'
                                        ? 'bg-card-dark border border-slate-800 text-slate-200'
                                        : 'bg-primary text-white'
                                    }`}>
                                    <p className="whitespace-pre-wrap">{message.content}</p>
                                </div>

                                {/* Product Recommendations */}
                                {message.recommendations && (
                                    <div className="mt-4 grid gap-3">
                                        {message.recommendations.map(product => (
                                            <Link
                                                key={product.id}
                                                to={`/product/${product.id}`}
                                                className="flex items-center gap-4 bg-card-dark border border-slate-800 rounded-xl p-3 hover:border-primary transition-colors"
                                            >
                                                <div className="w-16 h-16 bg-slate-700 rounded-lg overflow-hidden flex-shrink-0">
                                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 text-left">
                                                    <h4 className="font-semibold text-white">{product.name}</h4>
                                                    <p className="text-sm text-slate-400">{product.tagline}</p>
                                                    <div className="flex items-center gap-3 mt-1">
                                                        <span className="text-primary font-bold">${product.price}</span>
                                                        <span className="text-yellow-400 text-sm">★ {product.rating}</span>
                                                    </div>
                                                </div>
                                                <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                        <div className="flex gap-4">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-sm text-primary">smart_toy</span>
                            </div>
                            <div className="bg-card-dark border border-slate-800 rounded-2xl px-4 py-3">
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                    <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Quick Prompts */}
                <div className="px-6 py-3 border-t border-slate-800">
                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => handleQuickPrompt('Best camera phone under $1000')}
                            className="text-sm bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full hover:bg-slate-700"
                        >
                            📸 Best camera phone
                        </button>
                        <button
                            onClick={() => handleQuickPrompt('Phone with longest battery life')}
                            className="text-sm bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full hover:bg-slate-700"
                        >
                            🔋 Long battery life
                        </button>
                        <button
                            onClick={() => handleQuickPrompt('Best phone for gaming')}
                            className="text-sm bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full hover:bg-slate-700"
                        >
                            🎮 Gaming phones
                        </button>
                        <button
                            onClick={() => handleQuickPrompt('Budget phones under $500')}
                            className="text-sm bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full hover:bg-slate-700"
                        >
                            💰 Budget friendly
                        </button>
                    </div>
                </div>

                {/* Input */}
                <form onSubmit={handleSend} className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 bg-slate-800 rounded-xl px-4 py-3">
                        <button type="button" className="text-slate-400 hover:text-white">
                            <span className="material-symbols-outlined">add_circle</span>
                        </button>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask me anything about smartphones..."
                            className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim()}
                            className={`p-2 rounded-lg ${input.trim() ? 'bg-primary text-white' : 'bg-slate-700 text-slate-500'}`}
                        >
                            <span className="material-symbols-outlined">send</span>
                        </button>
                    </div>
                    <p className="text-xs text-slate-500 text-center mt-2">
                        Have questions? Ask AI →
                    </p>
                </form>
            </div>
        </div>
    );
}

export default AIChat;
