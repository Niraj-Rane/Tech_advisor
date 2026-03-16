import { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark py-12">
            <div className="max-w-6xl mx-auto px-4 md:px-10">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-8">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <span>›</span>
                    <span className="text-slate-200">Contact</span>
                </div>

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Get in Touch</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Have questions or feedback? We'd love to hear from you.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        {[
                            { icon: 'mail', title: 'Email', value: 'support@techadvisor.com', link: 'mailto:support@techadvisor.com' },
                            { icon: 'call', title: 'Phone', value: '+1 (555) 123-4567', link: 'tel:+15551234567' },
                            { icon: 'location_on', title: 'Office', value: 'San Francisco, CA', link: null },
                        ].map((item, i) => (
                            <div key={i} className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-primary">{item.icon}</span>
                                </div>
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{item.title}</h3>
                                {item.link ? (
                                    <a href={item.link} className="text-primary hover:text-blue-600">{item.value}</a>
                                ) : (
                                    <p className="text-slate-600 dark:text-slate-400">{item.value}</p>
                                )}
                            </div>
                        ))}

                        {/* Social Links */}
                        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 p-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Follow Us</h3>
                            <div className="flex gap-3">
                                {['X', 'linkedin', 'github'].map((social) => (
                                    <a key={social} href="#" className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors">
                                        <span className="text-sm font-bold">{social[0].toUpperCase()}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="md:col-span-2 bg-white dark:bg-card-dark rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8">
                        {submitted ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                                    <span className="material-symbols-outlined text-green-600 text-3xl">check_circle</span>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h2>
                                <p className="text-slate-600 dark:text-slate-400 mb-6">We'll get back to you within 24 hours.</p>
                                <button onClick={() => setSubmitted(false)} className="text-primary hover:text-blue-600 font-medium">
                                    Send another message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Send us a message</h2>

                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Name</label>
                                        <input type="text" required placeholder="Your name" className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email</label>
                                        <input type="email" required placeholder="your@email.com" className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Subject</label>
                                    <select className="w-full h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent">
                                        <option>General Inquiry</option>
                                        <option>Product Feedback</option>
                                        <option>Partnership</option>
                                        <option>Support</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                    <textarea rows={5} required placeholder="How can we help?" className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent resize-none" />
                                </div>

                                <button type="submit" className="w-full h-11 bg-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-primary/25">
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
