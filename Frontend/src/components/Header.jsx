import { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#101922]/80 backdrop-blur-md">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 text-slate-900 dark:text-white">
                    <div className="w-8 h-8 text-primary flex items-center justify-center bg-primary/10 rounded-lg">
                        <span className="material-symbols-outlined text-2xl">smart_toy</span>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">TechAdvisor</h2>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link
                        to="/#how-it-works"
                        className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                    >
                        How it Works
                    </Link>
                    <Link
                        to="/products"
                        className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                    >
                        Browse
                    </Link>
                    <Link
                        to="/search"
                        className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                    >
                        Reviews
                    </Link>
                    <Link
                        to="/about"
                        className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                    >
                        About
                    </Link>
                    <Link
                        to="/contact"
                        className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                    >
                        Contact
                    </Link>
                </nav>

                {/* Auth Buttons */}
                <div className="flex items-center gap-4">
                    <Link
                        to="/login"
                        className="hidden sm:block text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary"
                    >
                        Sign In
                    </Link>
                    <button className="flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-white text-sm font-bold shadow-sm hover:bg-blue-600 transition-colors">
                        Get Started
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden flex items-center justify-center"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">
                            {mobileMenuOpen ? 'close' : 'menu'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101922]">
                    <nav className="flex flex-col p-4 gap-4">
                        <Link
                            to="/#how-it-works"
                            className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            How it Works
                        </Link>
                        <Link
                            to="/products"
                            className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Browse
                        </Link>
                        <Link
                            to="/search"
                            className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Reviews
                        </Link>
                        <Link
                            to="/about"
                            className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            About
                        </Link>
                        <Link
                            to="/contact"
                            className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Contact
                        </Link>
                        <Link
                            to="/login"
                            className="text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-primary sm:hidden"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            Sign In
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}

export default Header;
