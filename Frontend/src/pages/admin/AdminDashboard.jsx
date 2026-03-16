import AdminLayout from '../../components/AdminLayout';
import StatCard from '../../components/StatCard';
import { products } from '../../data/products';

function AdminDashboard() {
    // Mock data for dashboard
    const recentActivity = [
        { id: 1, action: 'New user registered', user: 'John Doe', time: '5 min ago', icon: 'person_add', color: 'text-green-500' },
        { id: 2, action: 'Product updated', user: 'Admin', time: '15 min ago', icon: 'edit', color: 'text-blue-500' },
        { id: 3, action: 'New order placed', user: 'Jane Smith', time: '1 hour ago', icon: 'shopping_cart', color: 'text-purple-500' },
        { id: 4, action: 'Review submitted', user: 'Mike Johnson', time: '2 hours ago', icon: 'star', color: 'text-yellow-500' },
        { id: 5, action: 'Product viewed 100 times', user: 'System', time: '3 hours ago', icon: 'visibility', color: 'text-slate-500' },
    ];

    const topProducts = products.slice(0, 5);

    return (
        <AdminLayout>
            {/* Page Header */}
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                <StatCard
                    icon="inventory_2"
                    title="Total Products"
                    value={products.length}
                    change="+12%"
                    changeType="positive"
                    bgGradient="from-blue-500 to-blue-600"
                />
                <StatCard
                    icon="group"
                    title="Total Users"
                    value="5,432"
                    change="+8%"
                    changeType="positive"
                    bgGradient="from-green-500 to-green-600"
                />
                <StatCard
                    icon="payments"
                    title="Revenue"
                    value="$124.5k"
                    change="+23%"
                    changeType="positive"
                    bgGradient="from-purple-500 to-purple-600"
                />
                <StatCard
                    icon="shopping_cart"
                    title="Orders"
                    value="1,284"
                    change="-3%"
                    changeType="negative"
                    bgGradient="from-orange-500 to-orange-600"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sales Chart Placeholder */}
                <div className="lg:col-span-2 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Sales Overview</h2>
                        <select className="text-sm bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-300">
                            <option>Last 7 days</option>
                            <option>Last 30 days</option>
                            <option>Last 90 days</option>
                        </select>
                    </div>

                    {/* Chart Visualization */}
                    <div className="h-64 flex items-end justify-between gap-2 px-4">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                            const heights = [60, 75, 45, 90, 80, 95, 70];
                            return (
                                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                                    <div
                                        className="w-full bg-gradient-to-t from-primary to-blue-400 rounded-t-lg transition-all hover:opacity-80"
                                        style={{ height: `${heights[i]}%` }}
                                    />
                                    <span className="text-xs text-slate-500 dark:text-slate-400">{day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h2>
                    <div className="space-y-4">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="flex items-start gap-3">
                                <div className={`w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center ${activity.color}`}>
                                    <span className="material-symbols-outlined text-lg">{activity.icon}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-slate-700 dark:text-slate-300 truncate">{activity.action}</p>
                                    <p className="text-xs text-slate-500">{activity.user} • {activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 text-sm text-primary hover:text-blue-600 font-medium">
                        View All Activity
                    </button>
                </div>
            </div>

            {/* Top Products */}
            <div className="mt-6 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Top Products</h2>
                    <a href="/admin/products" className="text-sm text-primary hover:text-blue-600 font-medium">View All</a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                <th className="pb-3">Product</th>
                                <th className="pb-3">Price</th>
                                <th className="pb-3">Rating</th>
                                <th className="pb-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {topProducts.map((product) => (
                                <tr key={product.id} className="text-sm">
                                    <td className="py-3">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-10 h-10 rounded-lg object-cover"
                                            />
                                            <div>
                                                <p className="font-medium text-slate-900 dark:text-white">{product.name}</p>
                                                <p className="text-xs text-slate-500">{product.brand}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-3 text-slate-700 dark:text-slate-300">${product.price}</td>
                                    <td className="py-3">
                                        <div className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-yellow-500 text-sm">star</span>
                                            <span className="text-slate-700 dark:text-slate-300">{product.rating}</span>
                                        </div>
                                    </td>
                                    <td className="py-3">
                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                                            Active
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}

export default AdminDashboard;
