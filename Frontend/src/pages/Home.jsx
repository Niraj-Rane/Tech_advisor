import { Link } from 'react-router-dom';
import SearchInput from '../components/SearchInput';
import FeatureCard from '../components/FeatureCard';
import ProductCard from '../components/ProductCard';
import { products, userAvatars } from '../data/products';

function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative w-full py-20 lg:py-32 px-4 md:px-10 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 -z-10 bg-background-light dark:bg-background-dark">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-50 dark:opacity-20" />
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl opacity-50 dark:opacity-20" />
                </div>

                <div className="max-w-[960px] mx-auto flex flex-col items-center text-center gap-8 relative z-10">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                        </span>
                        AI Model v2.0 Now Live
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-slate-900 dark:text-white max-w-4xl">
                        Your Personal <span className="gradient-text">AI Tech Expert.</span>
                    </h1>

                    {/* Subheadline */}
                    <h2 className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl font-normal leading-relaxed">
                        Save hours of research. Get AI-powered recommendations in 30 seconds based on 10,000+ verified reviews.
                    </h2>

                    {/* Search Input */}
                    <SearchInput variant="hero" />

                    {/* Social Proof */}
                    <div className="pt-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <div className="flex -space-x-2">
                            {userAvatars.map((avatar, index) => (
                                <img
                                    key={index}
                                    alt={`User Avatar ${index + 1}`}
                                    className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-background-dark object-cover"
                                    src={avatar}
                                />
                            ))}
                        </div>
                        <span>Trusted by 50,000+ tech enthusiasts.</span>
                    </div>
                </div>
            </section>

            {/* Why Use TechAdvisor Section */}
            <section id="how-it-works" className="py-16 md:py-24 bg-white dark:bg-surface-dark border-y border-slate-100 dark:border-slate-800">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                    <div className="flex flex-col md:flex-row gap-12 md:gap-8 items-start">
                        {/* Left Column */}
                        <div className="md:w-1/3 flex flex-col gap-4">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Why use TechAdvisor?
                            </h2>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                We analyze thousands of reviews, benchmarks, and technical specifications to give you the single best recommendation tailored to you.
                            </p>
                            <Link
                                to="/chat"
                                className="text-primary font-semibold hover:text-blue-600 flex items-center gap-1 mt-2 group"
                            >
                                Learn more about our AI
                                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                                    arrow_forward
                                </span>
                            </Link>
                        </div>

                        {/* Right Column - Feature Cards */}
                        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <FeatureCard
                                icon="psychology"
                                title="AI Analysis"
                                description="Deep learning algorithms understand context, not just keywords, to find what you truly mean."
                                iconBgColor="bg-blue-100 dark:bg-blue-900/30"
                                iconColor="text-primary"
                            />
                            <FeatureCard
                                icon="payments"
                                title="Price Compare"
                                description="We scan 50+ major retailers instantly to find the lowest price and best financing options."
                                iconBgColor="bg-green-100 dark:bg-green-900/30"
                                iconColor="text-green-600"
                            />
                            <FeatureCard
                                icon="verified_user"
                                title="Unbiased Data"
                                description="Aggregated scores from trusted tech sources like The Verge and MKBHD without any bias."
                                iconBgColor="bg-purple-100 dark:bg-purple-900/30"
                                iconColor="text-purple-600"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Trending Smartphones Section */}
            <section className="py-16 bg-background-light dark:bg-background-dark">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            Trending Smartphones
                        </h2>
                        <Link
                            to="/products"
                            className="text-sm font-semibold text-primary hover:text-blue-600"
                        >
                            View All
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.slice(0, 4).map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                isComparing={false}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-16 md:py-24 px-4 bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-[800px] mx-auto text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 text-primary mb-6">
                        <span className="material-symbols-outlined">mark_email_unread</span>
                    </div>

                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                        Stay ahead of the tech curve
                    </h2>

                    <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl mx-auto">
                        Get the latest smartphone reviews, price drop alerts, and AI-driven tech tips delivered straight to your inbox.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-background-dark px-4 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                        />
                        <button
                            type="button"
                            className="h-12 px-6 rounded-lg bg-primary text-white font-bold hover:bg-blue-600 transition-colors shadow-sm"
                        >
                            Subscribe
                        </button>
                    </form>

                    <p className="text-xs text-slate-500 mt-4">
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            </section>
        </>
    );
}

export default Home;
