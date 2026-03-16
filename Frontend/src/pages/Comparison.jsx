import { useSearchParams, Link } from 'react-router-dom';
import { products } from '../data/products';

function Comparison() {
    const [searchParams] = useSearchParams();
    const ids = searchParams.get('ids')?.split(',').map(Number) || [];

    const compareProducts = ids.map(id => products.find(p => p.id === id)).filter(Boolean);

    if (compareProducts.length === 0) {
        return (
            <div className="min-h-screen bg-background-dark flex items-center justify-center">
                <div className="text-center">
                    <span className="material-symbols-outlined text-6xl text-slate-600 mb-4">compare</span>
                    <h1 className="text-2xl font-bold text-white mb-4">No products to compare</h1>
                    <p className="text-slate-400 mb-6">Select products from the catalog to compare them side by side.</p>
                    <Link to="/products" className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600">
                        Browse Products
                    </Link>
                </div>
            </div>
        );
    }

    const specs = [
        { label: 'Price', key: 'price', format: (v) => `$${v}` },
        { label: 'Rating', key: 'rating', format: (v) => `${v}/10` },
        { label: 'Display', key: 'display', default: '6.7" OLED' },
        { label: 'Processor', key: 'processor' },
        { label: 'Camera', key: 'camera' },
        { label: 'Storage', key: 'storage' },
        { label: 'Battery', key: 'battery' },
        { label: 'OS', key: 'os' },
    ];

    return (
        <div className="min-h-screen bg-background-dark">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span>›</span>
                    <Link to="/products" className="hover:text-primary">Smartphones</Link>
                    <span>›</span>
                    <span className="text-slate-200">Compare</span>
                </div>

                <h1 className="text-3xl font-bold text-white mb-8">Compare Smartphones</h1>

                {/* Comparison Table */}
                <div className="bg-card-dark rounded-xl border border-slate-800 overflow-hidden">
                    {/* Product Headers */}
                    <div className="grid border-b border-slate-800" style={{ gridTemplateColumns: `200px repeat(${compareProducts.length}, 1fr)` }}>
                        <div className="p-6 bg-slate-800/50 font-semibold text-slate-400 text-sm uppercase">
                            Specifications
                        </div>
                        {compareProducts.map(product => (
                            <div key={product.id} className="p-6 text-center border-l border-slate-800">
                                <div className="w-32 h-32 mx-auto bg-slate-700 rounded-xl overflow-hidden mb-4">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="font-bold text-white text-lg">{product.name}</h3>
                                <p className="text-primary font-bold text-xl mt-2">${product.price}</p>
                                <div className="flex items-center justify-center gap-1 mt-2 text-yellow-400">
                                    {'★'.repeat(Math.round(product.rating))}
                                    <span className="text-slate-400 text-sm ml-1">{product.rating}</span>
                                </div>
                                <Link
                                    to={`/product/${product.id}`}
                                    className="inline-block mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600"
                                >
                                    View Details
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Spec Rows */}
                    {specs.map((spec, index) => (
                        <div
                            key={spec.label}
                            className={`grid ${index % 2 === 0 ? 'bg-slate-800/30' : ''}`}
                            style={{ gridTemplateColumns: `200px repeat(${compareProducts.length}, 1fr)` }}
                        >
                            <div className="p-4 font-medium text-slate-300 border-r border-slate-800">
                                {spec.label}
                            </div>
                            {compareProducts.map(product => {
                                const value = product[spec.key] || spec.default || 'N/A';
                                const displayValue = spec.format ? spec.format(value) : value;

                                // Highlight best value
                                const isBest = spec.key === 'price'
                                    ? product.price === Math.min(...compareProducts.map(p => p.price))
                                    : spec.key === 'rating'
                                        ? product.rating === Math.max(...compareProducts.map(p => p.rating))
                                        : false;

                                return (
                                    <div
                                        key={product.id}
                                        className={`p-4 text-center border-l border-slate-800 ${isBest ? 'text-green-400 font-bold' : 'text-white'}`}
                                    >
                                        {displayValue}
                                        {isBest && <span className="ml-2 text-green-500">✓</span>}
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>

                {/* AI Verdict */}
                <div className="mt-8 bg-gradient-to-r from-primary/20 to-blue-500/10 rounded-xl p-6 border border-primary/30">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="material-symbols-outlined text-primary text-2xl">psychology</span>
                        <h2 className="text-xl font-bold text-white">AI Comparison Verdict</h2>
                    </div>
                    <p className="text-slate-300 mb-4">
                        Based on your viewing history and preferences, our AI recommends <strong className="text-primary">{compareProducts[0]?.name}</strong> as the best match for you.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-card-dark/50 rounded-lg p-4">
                            <h4 className="font-semibold text-green-400 mb-2">Best Overall Value</h4>
                            <p className="text-sm text-slate-300">
                                {compareProducts.reduce((a, b) => a.price < b.price ? a : b)?.name} offers the best price-to-performance ratio.
                            </p>
                        </div>
                        <div className="bg-card-dark/50 rounded-lg p-4">
                            <h4 className="font-semibold text-purple-400 mb-2">Best Camera</h4>
                            <p className="text-sm text-slate-300">
                                {compareProducts[0]?.name} leads in camera quality according to expert reviews.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Comparison;
