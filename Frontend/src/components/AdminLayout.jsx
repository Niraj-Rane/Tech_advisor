import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
    { path: '/admin', icon: 'dashboard', label: 'Dashboard' },
    { path: '/admin/products', icon: 'inventory_2', label: 'Products' },
    { path: '/admin/users', icon: 'group', label: 'Users' },
    { path: '/admin/settings', icon: 'settings', label: 'Settings' },
];

function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            {/* Mobile Header */}
            <header className="lg:hidden sticky top-0 z-50 bg-white dark:bg-surface-dark border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between px-4 h-16">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">
                                {mobileMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                        <Link to="/admin" className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
                            </div>
                            <span className="font-bold text-slate-900 dark:text-white">Admin Panel</span>
                        </Link>
                    </div>
                    <Link to="/" className="text-sm text-primary hover:text-blue-600">
                        View Site
                    </Link>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <nav className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${location.pathname === item.path
                                        ? 'bg-primary text-white'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </header>

            <div className="flex">
                {/* Desktop Sidebar */}
                <aside
                    className={`hidden lg:flex flex-col fixed top-0 left-0 h-screen bg-white dark:bg-surface-dark border-r border-slate-200 dark:border-slate-800 transition-all duration-300 z-40 ${sidebarOpen ? 'w-64' : 'w-20'
                        }`}
                >
                    {/* Sidebar Header */}
                    <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800">
                        {sidebarOpen && (
                            <Link to="/admin" className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary">admin_panel_settings</span>
                                </div>
                                <span className="font-bold text-slate-900 dark:text-white">Admin Panel</span>
                            </Link>
                        )}
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">
                                {sidebarOpen ? 'menu_open' : 'menu'}
                            </span>
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 py-4 px-3 space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${location.pathname === item.path
                                        ? 'bg-primary text-white shadow-lg shadow-primary/25'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                                {sidebarOpen && <span>{item.label}</span>}
                            </Link>
                        ))}
                    </nav>

                    {/* View Site Link */}
                    <div className="p-4 border-t border-slate-200 dark:border-slate-800">
                        <Link
                            to="/"
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${!sidebarOpen && 'justify-center'
                                }`}
                        >
                            <span className="material-symbols-outlined text-xl">public</span>
                            {sidebarOpen && <span>View Site</span>}
                        </Link>
                    </div>
                </aside>

                {/* Main Content */}
                <main
                    className={`flex-1 min-h-screen transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-20'
                        }`}
                >
                    {/* Top Bar */}
                    <div className="hidden lg:flex h-16 items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark sticky top-0 z-30">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="w-72 h-10 pl-10 pr-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                                <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">notifications</span>
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                                A
                            </div>
                        </div>
                    </div>

                    {/* Page Content */}
                    <div className="p-4 md:p-6">{children}</div>
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;
