import { useParams, Link } from 'react-router-dom';
import { getProductById, products } from '../data/products';

function ProductDetail() {
    const { id } = useParams();
    const product = getProductById(id);

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-4">Product not found</h1>
                    <Link to="/products" className="text-primary hover:underline">Browse all products</Link>
                </div>
            </div>
        );
    }

    const retailers = [
        { name: 'Retailer A', price: product.price, deal: true },
        { name: 'Retailer B', price: product.price + 50, deal: false },
    ];

    const reviews = [
        { source: 'TechRadar', rating: 4.5, text: 'The best smartphone ever made, but the price hike is real. The titanium feels great and the camera is a significant leap forward.' },
        { source: 'Pro Shooter Vlog', rating: 4.8, text: 'Planning the trip video recording today. The dynamic range is absolutely mindblowing for a pocket device.' },
    ];

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span>›</span>
                    <Link to="/products" className="hover:text-primary">Smartphones</Link>
                    <span>›</span>
                    <span className="text-slate-200">{product.name}</span>
                </div>

                {/* Main Product Section */}
                <div className="grid lg:grid-cols-2 gap-12 mb-12">
                    {/* Image Gallery */}
                    <div>
                        <div className="bg-slate-800 rounded-2xl overflow-hidden aspect-square relative">
                            {product.badge && (
                                <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded">
                                    {product.badge}
                                </div>
                            )}
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="flex gap-2 mt-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-20 h-20 bg-slate-800 rounded-lg overflow-hidden cursor-pointer hover:ring-2 ring-primary">
                                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <div className="flex text-yellow-400">
                                {'★'.repeat(Math.round(product.rating))}
                            </div>
                            <span className="text-sm text-slate-400">{product.rating} (2,402 reviews)</span>
                        </div>

                        <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
                        <p className="text-lg text-slate-400 mb-6">{product.tagline}</p>

                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-6">
                            ✨ AI RECOMMENDED FOR PHOTOGRAPHY
                        </div>

                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-3xl font-bold text-white">${product.price}</span>
                            <span className="text-slate-400">Starting Price</span>
                        </div>

                        <div className="flex gap-3 mb-8">
                            <button className="flex-1 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                                Check Prices
                            </button>
                            <button className="flex-1 border border-slate-600 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors">
                                Compare
                            </button>
                        </div>

                        <div className="text-sm text-slate-400 flex items-center gap-2">
                            <span className="material-symbols-outlined text-green-500">notifications_active</span>
                            Alert me when price drops below $999
                            <span className="bg-slate-700 px-2 py-0.5 rounded text-xs">NEW</span>
                        </div>
                    </div>
                </div>

                {/* AI Verdict */}
                <div className="bg-gradient-to-r from-primary/20 to-blue-500/10 rounded-2xl p-6 mb-12 border border-primary/30">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary">psychology</span>
                            </div>
                            <h2 className="text-xl font-bold text-white">AI Verdict: Highly Recommended</h2>
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-slate-400">AI Confidence</div>
                            <div className="text-2xl font-bold text-green-400">95%</div>
                        </div>
                    </div>

                    <p className="text-slate-300 mb-6">
                        Our AI analysis highlights this device as the market leader for content creators and power users
                        due to its superior imaging capabilities and processing efficiency.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">thumb_up</span>
                                Who it's best for
                            </h4>
                            <ul className="text-sm text-slate-300 space-y-1">
                                <li>• Content Creators - Unmatched professional-grade video</li>
                                <li>• Power Users - Multi-day battery life and seamless multitasking</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">thumb_down</span>
                                Who it's NOT for
                            </h4>
                            <ul className="text-sm text-slate-300 space-y-1">
                                <li>• Budget Hunters - The premium pricing isn't justified for basic users</li>
                                <li>• Gamers - While capable, specialized gaming phones offer better cooling</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Specs and Prices Grid */}
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                    {/* Technical Specs */}
                    <div className="bg-card-dark rounded-xl p-6 border border-slate-800">
                        <h3 className="text-xl font-bold text-white mb-6">Technical Specifications</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-xs text-slate-400 uppercase mb-1">Display</div>
                                <div className="font-semibold text-white">6.7" Super OLED</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 uppercase mb-1">Processor</div>
                                <div className="font-semibold text-white">{product.processor}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 uppercase mb-1">Main Camera</div>
                                <div className="font-semibold text-white">{product.camera}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 uppercase mb-1">Storage</div>
                                <div className="font-semibold text-white">{product.storage}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 uppercase mb-1">Battery</div>
                                <div className="font-semibold text-white">{product.battery}</div>
                            </div>
                            <div>
                                <div className="text-xs text-slate-400 uppercase mb-1">OS</div>
                                <div className="font-semibold text-white">{product.os}</div>
                            </div>
                        </div>
                        <button className="text-primary text-sm font-medium mt-4 hover:underline">
                            View Full Specifications
                        </button>
                    </div>

                    {/* Live Prices */}
                    <div className="bg-card-dark rounded-xl p-6 border border-slate-800">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white">Live Market Prices</h3>
                            <span className="text-xs text-green-400 flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                In Stock
                            </span>
                        </div>
                        <div className="space-y-4">
                            {retailers.map((retailer, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-slate-700 rounded"></div>
                                        <span className="text-white">{retailer.name}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-white">${retailer.price}</span>
                                        <button className={`px-4 py-1.5 rounded text-sm font-semibold ${retailer.deal ? 'bg-primary text-white' : 'bg-slate-700 text-slate-300'}`}>
                                            {retailer.deal ? 'View Deal' : 'View'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="text-primary text-sm font-medium mt-4 hover:underline">
                            View all 12 sellers →
                        </button>
                    </div>
                </div>

                {/* Reviews */}
                <div className="bg-card-dark rounded-xl p-6 border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6">Reviews & Sentiment</h3>
                    <div className="space-y-4">
                        {reviews.map((review, index) => (
                            <div key={index} className="border-b border-slate-700 pb-4 last:border-0">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold text-primary">{review.source}</span>
                                    <div className="flex items-center gap-1 text-yellow-400 text-sm">
                                        {'★'.repeat(Math.round(review.rating))}
                                        <span className="text-slate-400 ml-1">{review.rating}</span>
                                    </div>
                                </div>
                                <p className="text-slate-300 text-sm">"{review.text}"</p>
                            </div>
                        ))}
                    </div>
                    <button className="text-primary text-sm font-medium mt-4 hover:underline">
                        Read All 2,402 Reviews
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
