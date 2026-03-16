import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';

function AdminSettings() {
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General', icon: 'settings' },
        { id: 'appearance', label: 'Appearance', icon: 'palette' },
        { id: 'notifications', label: 'Notifications', icon: 'notifications' },
        { id: 'security', label: 'Security', icon: 'security' },
    ];

    return (
        <AdminLayout>
            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your application settings and preferences</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Tabs Navigation */}
                <div className="lg:w-64 flex-shrink-0">
                    <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm font-medium transition-colors ${activeTab === tab.id
                                        ? 'bg-primary text-white'
                                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Settings Content */}
                <div className="flex-1">
                    <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                        {/* General Settings */}
                        {activeTab === 'general' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">General Settings</h2>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Site Name</label>
                                    <input
                                        type="text"
                                        defaultValue="TechAdvisor"
                                        className="w-full max-w-md h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Site Description</label>
                                    <textarea
                                        rows={3}
                                        defaultValue="Your Personal AI Tech Expert. Get AI-powered recommendations in 30 seconds."
                                        className="w-full max-w-md px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Contact Email</label>
                                    <input
                                        type="email"
                                        defaultValue="support@techadvisor.com"
                                        className="w-full max-w-md h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Timezone</label>
                                    <select className="w-full max-w-md h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent">
                                        <option value="utc">UTC</option>
                                        <option value="est">Eastern Time (EST)</option>
                                        <option value="pst">Pacific Time (PST)</option>
                                        <option value="ist" selected>India Standard Time (IST)</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Appearance Settings */}
                        {activeTab === 'appearance' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Appearance</h2>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Theme</label>
                                    <div className="flex gap-4">
                                        {['Light', 'Dark', 'System'].map((theme) => (
                                            <label key={theme} className="relative cursor-pointer">
                                                <input type="radio" name="theme" value={theme.toLowerCase()} className="sr-only peer" defaultChecked={theme === 'Dark'} />
                                                <div className={`w-24 h-16 rounded-lg border-2 flex items-center justify-center ${theme === 'Light' ? 'bg-white border-slate-200' :
                                                        theme === 'Dark' ? 'bg-slate-900 border-slate-700' :
                                                            'bg-gradient-to-br from-white to-slate-900 border-slate-400'
                                                    } peer-checked:border-primary peer-checked:ring-2 peer-checked:ring-primary/20`}>
                                                    <span className={`text-xs font-medium ${theme === 'Dark' ? 'text-white' : 'text-slate-900'}`}>{theme}</span>
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Primary Color</label>
                                    <div className="flex gap-3">
                                        {['#137fec', '#10b981', '#8b5cf6', '#f97316', '#ef4444'].map((color) => (
                                            <button
                                                key={color}
                                                className={`w-10 h-10 rounded-full ring-2 ring-offset-2 ring-offset-white dark:ring-offset-card-dark ${color === '#137fec' ? 'ring-primary' : 'ring-transparent'
                                                    }`}
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Logo</label>
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                                            <span className="material-symbols-outlined text-primary text-3xl">smart_toy</span>
                                        </div>
                                        <button className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                                            Change Logo
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Notification Settings */}
                        {activeTab === 'notifications' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Notifications</h2>

                                {[
                                    { label: 'Email notifications for new users', description: 'Receive an email when a new user registers', checked: true },
                                    { label: 'Email notifications for new orders', description: 'Receive an email for every new order', checked: true },
                                    { label: 'Weekly analytics report', description: 'Get a weekly summary of your site analytics', checked: false },
                                    { label: 'Product review alerts', description: 'Notify when products receive new reviews', checked: true },
                                    { label: 'Low stock alerts', description: 'Alert when product stock is running low', checked: false },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-slate-700 last:border-0">
                                        <div>
                                            <p className="text-sm font-medium text-slate-900 dark:text-white">{item.label}</p>
                                            <p className="text-xs text-slate-500 dark:text-slate-400">{item.description}</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                                            <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Security Settings */}
                        {activeTab === 'security' && (
                            <div className="space-y-6">
                                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Security</h2>

                                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="material-symbols-outlined text-green-500">verified_user</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white">Two-Factor Authentication</span>
                                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">Enabled</span>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">Your account is protected with 2FA</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Change Password</label>
                                    <div className="space-y-3 max-w-md">
                                        <input
                                            type="password"
                                            placeholder="Current password"
                                            className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                        <input
                                            type="password"
                                            placeholder="New password"
                                            className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                        <input
                                            type="password"
                                            placeholder="Confirm new password"
                                            className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Session Timeout</label>
                                    <select className="w-full max-w-md h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent">
                                        <option value="30">30 minutes</option>
                                        <option value="60">1 hour</option>
                                        <option value="240">4 hours</option>
                                        <option value="1440">24 hours</option>
                                    </select>
                                </div>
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
        </AdminLayout>
    );
}

export default AdminSettings;
