import { useState } from 'react';
import { Link } from 'react-router-dom';

function Profile() {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark py-12">
            <div className="max-w-4xl mx-auto px-4 md:px-10">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span>›</span>
                    <span className="text-slate-200">Profile</span>
                </div>

                {/* Profile Header */}
                <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 mb-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                                JD
                            </div>
                            <button className="absolute bottom-0 right-0 w-8 h-8 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700">
                                <span className="material-symbols-outlined text-sm text-slate-600 dark:text-slate-300">edit</span>
                            </button>
                        </div>
                        <div className="text-center md:text-left flex-1">
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">John Doe</h1>
                            <p className="text-slate-500 dark:text-slate-400">john.doe@example.com</p>
                            <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                    Pro Member
                                </span>
                                <span className="text-xs text-slate-500">Member since Jan 2024</span>
                            </div>
                        </div>
                        <button className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                            Edit Profile
                        </button>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="flex gap-1 bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-1 mb-6">
                    {[
                        { id: 'profile', label: 'Profile', icon: 'person' },
                        { id: 'preferences', label: 'Preferences', icon: 'tune' },
                        { id: 'security', label: 'Security', icon: 'security' },
                        { id: 'notifications', label: 'Notifications', icon: 'notifications' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id
                                    ? 'bg-primary text-white'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                        >
                            <span className="material-symbols-outlined text-lg hidden sm:block">{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Personal Information</h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">First Name</label>
                                    <input
                                        type="text"
                                        defaultValue="John"
                                        className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Last Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Doe"
                                        className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                                    <input
                                        type="email"
                                        defaultValue="john.doe@example.com"
                                        className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        defaultValue="+1 (555) 123-4567"
                                        className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Bio</label>
                                <textarea
                                    rows={3}
                                    defaultValue="Tech enthusiast and gadget lover. Always on the lookout for the latest innovations."
                                    className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                                />
                            </div>
                        </div>
                    )}

                    {/* Preferences Tab */}
                    {activeTab === 'preferences' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Preferences</h2>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Interested Categories</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Smartphones', 'Laptops', 'Tablets', 'Wearables', 'Audio', 'Gaming'].map((cat) => (
                                        <label key={cat} className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-primary transition-colors">
                                            <input type="checkbox" defaultChecked={['Smartphones', 'Laptops'].includes(cat)} className="rounded border-slate-300 text-primary focus:ring-primary" />
                                            <span className="text-sm text-slate-700 dark:text-slate-300">{cat}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Price Range</label>
                                <select className="w-full max-w-md h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent">
                                    <option>Any price</option>
                                    <option>Under $500</option>
                                    <option>$500 - $1000</option>
                                    <option>$1000+</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preferred Brands</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Apple', 'Samsung', 'Google', 'OnePlus', 'Sony', 'Xiaomi'].map((brand) => (
                                        <button key={brand} className="px-3 py-1.5 rounded-full text-sm border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary transition-colors">
                                            {brand}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Security Settings</h2>

                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-green-600">verified_user</span>
                                    <div>
                                        <p className="font-medium text-green-800 dark:text-green-400">Two-Factor Authentication Enabled</p>
                                        <p className="text-sm text-green-600 dark:text-green-500">Your account is protected</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Change Password</h3>
                                <div className="space-y-3 max-w-md">
                                    <input type="password" placeholder="Current password" className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" />
                                    <input type="password" placeholder="New password" className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" />
                                    <input type="password" placeholder="Confirm new password" className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" />
                                </div>
                            </div>

                            <div>
                                <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Connected Accounts</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                                </svg>
                                            </div>
                                            <span className="text-sm font-medium text-slate-900 dark:text-white">Google</span>
                                        </div>
                                        <span className="text-xs text-green-600">Connected</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Notifications Tab */}
                    {activeTab === 'notifications' && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Notification Preferences</h2>

                            {[
                                { label: 'Price Drop Alerts', description: 'Get notified when products you like go on sale', checked: true },
                                { label: 'New Product Announcements', description: 'Be the first to know about new releases', checked: true },
                                { label: 'Weekly Newsletter', description: 'Receive our weekly tech digest', checked: false },
                                { label: 'Review Responses', description: 'Notifications when someone responds to your reviews', checked: true },
                                { label: 'Marketing Emails', description: 'Promotional offers and special deals', checked: false },
                            ].map((item, index) => (
                                <div key={index} className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-700 last:border-0">
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">{item.label}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                                        <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end pt-6 mt-6 border-t border-slate-200 dark:border-slate-700">
                        <button className="px-6 py-2 rounded-lg bg-primary text-white font-semibold hover:bg-blue-600 transition-colors shadow-sm">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
