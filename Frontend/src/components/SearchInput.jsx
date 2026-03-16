import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchInput({ placeholder = "Search for smartphones...", variant = "hero" }) {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const placeholders = [
        "Best camera phone under $600",
        "Gaming phone with long battery",
        "Budget iPhone alternative"
    ];

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    if (variant === "hero") {
        return (
            <div className="w-full max-w-[640px] mt-4 relative group">
                {/* Gradient Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-blue-400 to-primary rounded-xl opacity-30 blur group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />

                <form onSubmit={handleSearch} className="relative flex items-center bg-white dark:bg-card-dark rounded-xl shadow-lg ring-1 ring-slate-900/5 dark:ring-white/10 p-2 h-[66px]">
                    {/* Icon */}
                    <div className="pl-4 pr-3 text-slate-400 flex-shrink-0">
                        <span className="material-symbols-outlined">auto_awesome</span>
                    </div>

                    {/* Input with animated placeholder */}
                    <div className="flex-1 relative h-full overflow-hidden mx-2">
                        {!query && (
                            <>
                                {placeholders.map((text, index) => (
                                    <span key={index} className="placeholder-text text-slate-400 text-base md:text-lg">
                                        {text}
                                    </span>
                                ))}
                            </>
                        )}
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="absolute inset-0 w-full h-full bg-transparent border-0 focus:ring-0 text-slate-900 dark:text-white text-base md:text-lg p-0 outline-none"
                            style={{ background: 'transparent' }}
                        />
                    </div>

                    {/* Search Button */}
                    <button
                        type="submit"
                        className="hidden sm:flex items-center justify-center h-10 px-6 rounded-lg bg-primary text-white font-semibold hover:bg-blue-600 transition-colors shadow-md flex-shrink-0"
                    >
                        Start AI Search
                    </button>
                    <button
                        type="submit"
                        className="sm:hidden flex items-center justify-center h-10 w-10 rounded-lg bg-primary text-white hover:bg-blue-600 transition-colors shadow-md flex-shrink-0"
                    >
                        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </button>
                </form>

                {/* Popular searches */}
                <div className="mt-3 flex items-center justify-center gap-4 text-xs text-slate-500 dark:text-slate-500">
                    <span>Popular:</span>
                    <button
                        onClick={() => navigate('/search?q=best+camera+under+800')}
                        className="hover:text-primary underline decoration-dotted"
                    >
                        Best camera under $800
                    </button>
                    <button
                        onClick={() => navigate('/search?q=battery+life+kings')}
                        className="hover:text-primary underline decoration-dotted"
                    >
                        Battery life kings
                    </button>
                </div>
            </div>
        );
    }

    // Compact variant for header
    return (
        <form onSubmit={handleSearch} className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-3 py-2">
            <span className="material-symbols-outlined text-slate-400 text-xl mr-2">search</span>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className="bg-transparent border-0 focus:ring-0 text-slate-900 dark:text-white text-sm outline-none w-full"
            />
        </form>
    );
}

export default SearchInput;
