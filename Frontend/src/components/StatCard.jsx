function StatCard({ icon, title, value, change, changeType = 'positive', bgGradient = 'from-blue-500 to-blue-600' }) {
    return (
        <div className="relative overflow-hidden bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-md transition-shadow">
            {/* Background Decoration */}
            <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${bgGradient} rounded-full opacity-10 blur-xl`} />

            <div className="relative flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{value}</p>
                    {change && (
                        <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${changeType === 'positive' ? 'text-green-500' : 'text-red-500'
                            }`}>
                            <span className="material-symbols-outlined text-sm">
                                {changeType === 'positive' ? 'trending_up' : 'trending_down'}
                            </span>
                            <span>{change}</span>
                            <span className="text-slate-400 font-normal">vs last month</span>
                        </div>
                    )}
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${bgGradient} flex items-center justify-center shadow-lg`}>
                    <span className="material-symbols-outlined text-white text-xl">{icon}</span>
                </div>
            </div>
        </div>
    );
}

export default StatCard;
