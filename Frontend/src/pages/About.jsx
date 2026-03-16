import { Link } from 'react-router-dom';

function About() {
    const team = [
        { name: 'Alex Chen', role: 'CEO & Founder', image: 'A', color: 'from-blue-500 to-blue-600' },
        { name: 'Sarah Miller', role: 'CTO', image: 'S', color: 'from-purple-500 to-purple-600' },
        { name: 'Mike Johnson', role: 'Head of AI', image: 'M', color: 'from-green-500 to-green-600' },
        { name: 'Emily Davis', role: 'Product Lead', image: 'E', color: 'from-orange-500 to-orange-600' },
    ];

    const stats = [
        { value: '50K+', label: 'Active Users' },
        { value: '10K+', label: 'Reviews Analyzed' },
        { value: '500+', label: 'Products Listed' },
        { value: '99%', label: 'Accuracy Rate' },
    ];

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            {/* Hero */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-50" />
                </div>
                <div className="max-w-4xl mx-auto px-4 md:px-10 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6">
                        Making Tech Decisions <span className="gradient-text">Effortless</span>
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        We help millions make informed tech purchases using AI and data-driven insights.
                    </p>
                </div>
            </section>

            {/* Stats */}
            <section className="py-16 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, i) => (
                            <div key={i} className="text-center">
                                <p className="text-3xl font-black text-primary">{stat.value}</p>
                                <p className="text-slate-600 dark:text-slate-400 mt-1">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-16">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">Our Values</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: 'verified_user', title: 'Unbiased', desc: 'Data-driven recommendations without sponsored content.' },
                            { icon: 'psychology', title: 'AI-First', desc: 'Cutting-edge AI to analyze products better than humans.' },
                            { icon: 'favorite', title: 'User-Centric', desc: 'Your experience always comes first.' },
                        ].map((v, i) => (
                            <div key={i} className="text-center p-6 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800">
                                <div className="w-14 h-14 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-primary text-2xl">{v.icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{v.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-16 bg-white dark:bg-surface-dark border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white text-center mb-12">Our Team</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {team.map((m, i) => (
                            <div key={i} className="text-center p-6">
                                <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-lg`}>
                                    {m.image}
                                </div>
                                <h3 className="font-semibold text-slate-900 dark:text-white">{m.name}</h3>
                                <p className="text-sm text-slate-500">{m.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-r from-primary to-blue-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Ready to find your perfect device?</h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/chat" className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-blue-50 transition-colors">
                            Try AI Advisor
                        </Link>
                        <Link to="/contact" className="px-8 py-3 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;
