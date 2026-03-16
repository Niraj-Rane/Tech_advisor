import { Link } from 'react-router-dom';

function ProductCard({ product, onCompareToggle, isComparing }) {
    const {
        id,
        name,
        tagline,
        price,
        originalPrice,
        rating,
        image,
        features = [],
        badge
    } = product;

    return (
        <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
            {/* Image Container */}
            <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 dark:bg-gray-800 relative group">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${image}')` }}
                />

                {/* Badge */}
                {badge && (
                    <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded shadow-sm uppercase">
                        {badge}
                    </div>
                )}

                {/* Rating */}
                <div className="absolute top-3 right-3 bg-white dark:bg-slate-900 text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
                    <span className="text-yellow-500">★</span> {rating}
                </div>

                {/* Compare Checkbox */}
                <div className="absolute bottom-3 left-3">
                    <div
                        className="flex items-center gap-1.5 bg-white/90 dark:bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md cursor-pointer hover:bg-white dark:hover:bg-black transition-colors"
                        onClick={() => onCompareToggle && onCompareToggle(id)}
                    >
                        <input
                            type="checkbox"
                            checked={isComparing}
                            onChange={() => onCompareToggle && onCompareToggle(id)}
                            className="w-3.5 h-3.5 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer"
                        />
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-200 select-none">Compare</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{tagline}</p>

                {/* Tags */}
                {features.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2 mb-4">
                        {features.slice(0, 2).map((feature, index) => (
                            <span
                                key={index}
                                className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] uppercase font-semibold text-slate-600 dark:text-slate-300 tracking-wide"
                            >
                                {feature}
                            </span>
                        ))}
                    </div>
                )}

                {/* Price and CTA */}
                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        {originalPrice && (
                            <span className="text-sm text-slate-400 line-through">${originalPrice}</span>
                        )}
                        <span className="font-bold text-slate-900 dark:text-white">${price}</span>
                    </div>
                    <Link
                        to={`/product/${id}`}
                        className="text-sm font-semibold text-primary hover:text-blue-700"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
