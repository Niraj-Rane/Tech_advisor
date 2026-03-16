import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="bg-background-light dark:bg-background-dark py-12 px-4 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-[1280px] mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
                {/* Brand Column */}
                <div className="col-span-2 lg:col-span-2 flex flex-col gap-4">
                    <Link to="/" className="flex items-center gap-2 text-slate-900 dark:text-white">
                        <span className="material-symbols-outlined text-primary">smart_toy</span>
                        <span className="text-lg font-bold">TechAdvisor</span>
                    </Link>
                    <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xs">
                        Empowering consumers with AI-driven technology insights to make smarter purchasing decisions.
                    </p>
                    <div className="flex gap-4 mt-2">
                        {/* Facebook */}
                        <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                            <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                            </svg>
                        </a>
                        {/* Twitter */}
                        <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                            <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                            </svg>
                        </a>
                        {/* Instagram */}
                        <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                            <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.944 2.013 9.284 2 11.714 2h.601zm-.391 1.442h-.453c-2.213 0-2.478.012-3.367.05-.805.037-1.243.17-1.534.283-.385.15-.66.329-.949.618-.29.29-.469.564-.618.949-.113.291-.246.73-.283 1.534-.038.889-.05 1.154-.05 3.367v.576c0 2.213.012 2.478.05 3.367.037.805.17 1.243.283 1.534.15.385.329.66.618.949.29.29.564.469.949.618.291.113.73.246 1.534.283.889.038 1.154.05 3.367.05h.576c2.213 0 2.478-.012 3.367-.05.805-.037 1.243-.17 1.534-.283.385-.15.66-.329.949-.618.29-.29.469-.564.618-.949.113-.291.246-.73.283-1.534.038-.889.05-1.154.05-3.367v-.576c0-2.213-.012-2.478-.05-3.367-.037-.805-.17-1.243-.283-1.534a2.56 2.56 0 00-.618-.949 2.564 2.564 0 00-.949-.618c-.291-.113-.73-.246-1.534-.283-.889-.038-1.154-.05-3.367-.05zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Product Links */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Product</h4>
                    <Link to="/products" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Smartphone Finder</Link>
                    <Link to="/search" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Deal Tracker</Link>
                    <Link to="/search" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Reviews</Link>
                    <Link to="/compare" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Comparisons</Link>
                </div>

                {/* Company Links */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Company</h4>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">About Us</a>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Careers</a>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Press</a>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Contact</a>
                </div>

                {/* Legal Links */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Legal</h4>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Privacy Policy</a>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Terms of Service</a>
                    <a href="#" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary">Cookie Policy</a>
                </div>
            </div>

            {/* Copyright */}
            <div className="max-w-[1280px] mx-auto mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
                © 2024 TechAdvisor Inc. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
