function FeatureCard({ icon, title, description, iconBgColor = "bg-blue-100 dark:bg-blue-900/30", iconColor = "text-primary" }) {
    return (
        <div className="p-6 rounded-xl bg-background-light dark:bg-card-dark border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-all duration-300 group">
            <div className={`w-12 h-12 rounded-lg ${iconBgColor} ${iconColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined">{icon}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
    );
}

export default FeatureCard;
