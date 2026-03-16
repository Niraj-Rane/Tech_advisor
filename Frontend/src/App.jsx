import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProductListing from './pages/ProductListing'
import ProductDetail from './pages/ProductDetail'
import SearchResults from './pages/SearchResults'
import Comparison from './pages/Comparison'
import AIChat from './pages/AIChat'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import About from './pages/About'
import Contact from './pages/Contact'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AdminUsers from './pages/admin/AdminUsers'
import AdminSettings from './pages/admin/AdminSettings'

function App() {
    return (
        <Router>
            <Routes>
                {/* Admin Routes (no header/footer) */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/users" element={<AdminUsers />} />
                <Route path="/admin/settings" element={<AdminSettings />} />

                {/* Auth Routes (no header/footer) */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Main Routes (with header/footer) */}
                <Route path="/*" element={
                    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased overflow-x-hidden">
                        <Header />
                        <main className="flex flex-col min-h-screen">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/products" element={<ProductListing />} />
                                <Route path="/product/:id" element={<ProductDetail />} />
                                <Route path="/search" element={<SearchResults />} />
                                <Route path="/compare" element={<Comparison />} />
                                <Route path="/chat" element={<AIChat />} />
                                <Route path="/profile" element={<Profile />} />
                                <Route path="/about" element={<About />} />
                                <Route path="/contact" element={<Contact />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                } />
            </Routes>
        </Router>
    )
}

export default App

