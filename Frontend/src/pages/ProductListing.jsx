import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, brands } from '../data/products';

function ProductListing() {
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [priceRange, setPriceRange] = useState([0, 1500]);
    const [compareList, setCompareList] = useState([]);
    const [sortBy, setSortBy] = useState('recommended');
    const [viewMode, setViewMode] = useState('grid');

    const toggleBrand = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand)
                ? prev.filter(b => b !== brand)
                : [...prev, brand]
        );
    };

    const toggleCompare = (productId) => {
        setCompareList(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : prev.length < 4 ? [...prev, productId] : prev
        );
    };

    const filteredProducts = products.filter(product => {
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
            return false;
        }
        if (product.price < priceRange[0] || product.price > priceRange[1]) {
            return false;
        }
        return true;
    });

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            {/* AI Banner */}
            <div className="bg-surface-dark border-b border-slate-800">
                <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <span className="text-lg">🤖</span>
                            <div>
                                <span className="text-primary font-semibold text-sm">AI Personalized Results Active</span>
                                <p className="text-xs text-slate-400">Based on your photography preference</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="text-primary text-sm font-medium hover:underline">Change Preferences</button>
                            <button className="text-sm text-slate-400 border border-slate-600 px-3 py-1 rounded hover:bg-slate-700">Turn Off</button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span>›</span>
                    <span className="text-slate-200">Smartphones</span>
                </div>

                <div className="flex gap-8">
                    {/* Filters Sidebar */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <div className="sticky top-24">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-slate-900 dark:text-white">Filters</h3>
                                <button className="text-sm text-primary hover:underline">Reset All</button>
                            </div>

                            {/* Brand Filter */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Brand</h4>
                                <div className="space-y-2">
                                    {brands.map(brand => (
                                        <label key={brand.name} className="flex items-center gap-2 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                checked={selectedBrands.includes(brand.name)}
                                                onChange={() => toggleBrand(brand.name)}
                                                className="rounded border-slate-300 dark:border-slate-600 text-primary focus:ring-primary"
                                            />
                                            <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary">
                                                {brand.name}
                                            </span>
                                            <span className="text-xs text-slate-400 ml-auto">({brand.count})</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="mb-6">
                                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Price Range</h4>
                                <input
                                    type="range"
                                    min="0"
                                    max="1500"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                    className="w-full accent-primary"
                                />
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-sm text-slate-400">Min</span>
                                    <input
                                        type="text"
                                        value={`$${priceRange[0]}`}
                                        readOnly
                                        className="w-20 text-sm bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white"
                                    />
                                    <span className="text-slate-400">-</span>
                                    <span className="text-sm text-slate-400">Max</span>
                                    <input
                                        type="text"
                                        value={`$${priceRange[1]}`}
                                        readOnly
                                        className="w-20 text-sm bg-slate-800 border border-slate-700 rounded px-2 py-1 text-white"
                                    />
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Applied Filters */}
                        {selectedBrands.length > 0 && (
                            <div className="flex items-center gap-2 mb-4">
                                <span className="text-sm text-slate-400">Applied:</span>
                                {selectedBrands.map(brand => (
                                    <span
                                        key={brand}
                                        className="inline-flex items-center gap-1 bg-primary/20 text-primary px-2 py-1 rounded text-sm"
                                    >
                                        {brand}
                                        <button onClick={() => toggleBrand(brand)} className="hover:text-white">×</button>
                                    </span>
                                ))}
                                <button
                                    onClick={() => setSelectedBrands([])}
                                    className="text-sm text-slate-400 hover:text-primary"
                                >
                                    Clear All
                                </button>
                            </div>
                        )}

                        {/* Title and Sort */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Smartphones</h1>
                                <p className="text-sm text-slate-400 mt-1">Showing {filteredProducts.length} results</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-slate-400">Sort by:</span>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-sm text-white focus:ring-primary"
                                    >
                                        <option value="recommended">AI Recommended</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="rating">Highest Rated</option>
                                    </select>
                                </div>
                                <div className="flex items-center border border-slate-700 rounded overflow-hidden">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}
                                    >
                                        <span className="material-symbols-outlined text-sm">grid_view</span>
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-slate-400 hover:text-white'}`}
                                    >
                                        <span className="material-symbols-outlined text-sm">view_list</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Product Grid */}
                        <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    isComparing={compareList.includes(product.id)}
                                    onCompareToggle={toggleCompare}
                                />
                            ))}
                        </div>
                    </main>
                </div>
            </div>

            {/* Compare Bar */}
            {compareList.length > 0 && (
                <div className="fixed bottom-0 left-0 right-0 bg-card-dark border-t border-slate-700 p-4 z-40">
                    <div className="max-w-[1280px] mx-auto flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {compareList.map(id => {
                                    const product = products.find(p => p.id === id);
                                    return (
                                        <div key={id} className="w-12 h-12 rounded-lg bg-slate-700 border-2 border-card-dark overflow-hidden">
                                            <img src={product?.image} alt={product?.name} className="w-full h-full object-cover" />
                                        </div>
                                    );
                                })}
                            </div>
                            <div>
                                <span className="font-semibold text-white">COMPARING ({compareList.length})</span>
                                <button
                                    onClick={() => setCompareList([])}
                                    className="text-sm text-slate-400 hover:text-primary ml-4"
                                >
                                    Clear
                                </button>
                            </div>
                        </div>
                        <Link
                            to={`/compare?ids=${compareList.join(',')}`}
                            className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                        >
                            Compare ({compareList.length})
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductListing;
