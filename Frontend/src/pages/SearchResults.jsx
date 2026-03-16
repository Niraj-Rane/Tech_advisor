import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, brands, searchProducts } from '../data/products';

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [compareList, setCompareList] = useState([]);

    const searchResults = query ? searchProducts(query) : products;

    const toggleBrand = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    };

    const toggleCompare = (productId) => {
        setCompareList(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : prev.length < 4 ? [...prev, productId] : prev
        );
    };

    const filteredResults = searchResults.filter(product => {
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
            return false;
        }
        return true;
    });

    // Mock AI recommendations
    const topRecommendations = filteredResults.slice(0, 3).map((p, i) => ({
        ...p,
        matchPercent: 98 - (i * 4),
        aiNote: i === 0
            ? "The undisputed battery champion with 2 days of moderate use!"
            : i === 1
                ? "Best value option that doesn't compromise on battery endurance."
                : "Clean software experience with highly optimized battery usage."
    }));

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span>›</span>
                    <span className="text-slate-200">Search Results</span>
                </div>

                <div className="flex gap-8">
                    {/* Filters Sidebar */}
                    <aside className="hidden lg:block w-56 flex-shrink-0">
                        <div className="sticky top-24">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-white">Filters</h3>
                                <button className="text-sm text-primary hover:underline">Clear all</button>
                            </div>

                            {/* Brand Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-white mb-3">Brand</h4>
                                <div className="space-y-2">
                                    {brands.slice(0, 4).map(brand => (
                                        <label key={brand.name} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedBrands.includes(brand.name)}
                                                onChange={() => toggleBrand(brand.name)}
                                                className="rounded border-slate-600 text-primary focus:ring-primary bg-slate-800"
                                            />
                                            <span className="text-sm text-slate-300">{brand.name}</span>
                                            <span className="text-xs text-slate-500 ml-auto">({brand.count})</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Battery Life Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-white mb-3">Battery Life</h4>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="rounded border-slate-600 text-primary focus:ring-primary bg-slate-800" />
                                        <span className="text-sm text-slate-300">5000mAh+</span>
                                        <span className="text-xs text-slate-500 ml-auto">(8)</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="rounded border-slate-600 text-primary focus:ring-primary bg-slate-800" />
                                        <span className="text-sm text-slate-300">4500mAh - 5000mAh</span>
                                        <span className="text-xs text-slate-500 ml-auto">(22)</span>
                                    </label>
                                </div>
                            </div>

                            {/* AI Narrow Down */}
                            <div className="bg-surface-dark rounded-xl p-4 border border-slate-700">
                                <p className="text-sm text-slate-400 mb-3">Too many results?</p>
                                <button className="w-full bg-primary/20 text-primary py-2 rounded-lg text-sm font-semibold hover:bg-primary/30 transition-colors">
                                    🤖 Let AI help narrow down
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Search Title */}
                        <div className="mb-6">
                            <h1 className="text-2xl font-bold text-white mb-2">
                                Results for '{query || 'smartphones'}'
                            </h1>
                            <p className="text-sm text-slate-400">
                                TechAdvisor analyzed 45 models and found these {filteredResults.length} match your request perfectly.
                            </p>
                        </div>

                        {/* AI Help Banner */}
                        <div className="bg-surface-dark rounded-xl p-4 mb-6 border border-slate-700 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">🎯</span>
                                <div>
                                    <h4 className="font-semibold text-white">Feeling overwhelmed by options?</h4>
                                    <p className="text-sm text-slate-400">Our AI can analyze your specific needs to find the perfect device.</p>
                                </div>
                            </div>
                            <Link
                                to="/chat"
                                className="bg-primary/20 text-primary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/30 flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                Let AI help narrow down your search
                            </Link>
                        </div>

                        {/* AI Top Recommendations */}
                        <div className="mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">auto_awesome</span>
                                    AI Top Recommendations
                                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded uppercase">High Relevance</span>
                                </h2>
                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                    Sorted by: <span className="text-white">Best Match</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {topRecommendations.map((product, index) => (
                                    <div key={product.id} className="bg-card-dark rounded-xl overflow-hidden border border-slate-700 hover:border-primary transition-colors">
                                        {/* Match Badge */}
                                        <div className="bg-gradient-to-r from-green-600/80 to-green-500/80 px-3 py-1 text-white text-sm font-semibold">
                                            {product.matchPercent}% Match
                                            {index === 0 && <span className="ml-2 text-green-200">✓</span>}
                                        </div>

                                        {/* AI Note */}
                                        <div className="p-3 bg-slate-800/50">
                                            <p className="text-xs text-slate-300 italic">"{product.aiNote}"</p>
                                        </div>

                                        {/* Product Image */}
                                        <div className="aspect-square bg-slate-800 relative">
                                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-4">
                                            <h3 className="font-bold text-white">{product.name}</h3>
                                            <p className="text-lg font-bold text-primary mt-1">${product.price}</p>
                                            <div className="flex gap-2 mt-2">
                                                {product.features.map((f, i) => (
                                                    <span key={i} className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">
                                                        {f}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="flex items-center gap-2 mt-4">
                                                <button className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-blue-600">
                                                    View Deal
                                                </button>
                                                <button
                                                    onClick={() => toggleCompare(product.id)}
                                                    className={`w-10 h-10 rounded-lg border flex items-center justify-center ${compareList.includes(product.id) ? 'bg-primary border-primary text-white' : 'border-slate-600 text-slate-400 hover:border-primary'
                                                        }`}
                                                >
                                                    <span className="material-symbols-outlined text-sm">compare</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Selection Bar */}
                            {compareList.length > 0 && (
                                <div className="mt-4 bg-card-dark rounded-lg p-3 flex items-center justify-between border border-slate-700">
                                    <div className="flex items-center gap-2 text-sm text-slate-300">
                                        <span className="material-symbols-outlined text-primary">check_circle</span>
                                        {compareList.length} items selected
                                        <button onClick={() => setCompareList([])} className="text-slate-400 hover:text-white ml-2">Clear</button>
                                    </div>
                                    <Link
                                        to={`/compare?ids=${compareList.join(',')}`}
                                        className="bg-primary text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-blue-600"
                                    >
                                        Compare
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* All Results */}
                        <div>
                            <h2 className="text-lg font-bold text-white mb-4">All Results ({filteredResults.length})</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {filteredResults.map(product => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        isComparing={compareList.includes(product.id)}
                                        onCompareToggle={toggleCompare}
                                    />
                                ))}
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default SearchResults;
