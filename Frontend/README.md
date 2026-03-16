# TechAdvisor

A modern, responsive React-based landing page and e-commerce platform for technology products with AI-powered chat assistance, product comparison features, and a complete admin dashboard.

## 🚀 Features

### User-Facing Features
- **Product Browsing** - Browse and filter technology products with responsive grid layout
- **Product Details** - Detailed product pages with specifications and reviews
- **Smart Search** - Search products with real-time results
- **Product Comparison** - Compare multiple products side-by-side
- **AI Chat Assistant** - Get personalized product recommendations via AI chat
- **User Authentication** - Login and registration system
- **User Profile** - Manage user profile and preferences
- **Dark Mode** - Full dark mode support across all pages

### Admin Dashboard
- **Dashboard Overview** - Statistics and analytics overview
- **Product Management** - Add, edit, and delete products
- **User Management** - Manage registered users
- **Settings** - Configure platform settings

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS & Autoprefixer** - CSS processing
- **ESLint** - Code linting

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── AdminLayout.jsx   # Admin panel layout wrapper
│   ├── DataTable.jsx     # Reusable data table component
│   ├── FeatureCard.jsx   # Feature display card
│   ├── Footer.jsx        # Site footer
│   ├── Header.jsx        # Site header with navigation
│   ├── ProductCard.jsx   # Product display card
│   ├── SearchInput.jsx   # Search input component
│   └── StatCard.jsx      # Statistics display card
├── data/                 # Mock data files
├── pages/                # Page components
│   ├── admin/            # Admin pages
│   │   ├── AdminDashboard.jsx
│   │   ├── AdminProducts.jsx
│   │   ├── AdminUsers.jsx
│   │   └── AdminSettings.jsx
│   ├── About.jsx
│   ├── AIChat.jsx
│   ├── Comparison.jsx
│   ├── Contact.jsx
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── ProductDetail.jsx
│   ├── ProductListing.jsx
│   ├── Profile.jsx
│   ├── Register.jsx
│   └── SearchResults.jsx
├── App.jsx               # Main app component with routing
├── main.jsx              # Application entry point
└── index.css             # Global styles
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd stitch_landing_home_page
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## 📜 Available Scripts

| Command         | Description                              |
|-----------------|------------------------------------------|
| `npm run dev`   | Start development server                 |
| `npm run build` | Build for production                     |
| `npm run lint`  | Run ESLint for code quality checks       |
| `npm run preview` | Preview production build locally       |

## 🛤️ Routes

### Public Routes
| Route           | Description                     |
|-----------------|---------------------------------|
| `/`             | Home page                       |
| `/products`     | Product listing page            |
| `/product/:id`  | Product detail page             |
| `/search`       | Search results page             |
| `/compare`      | Product comparison page         |
| `/chat`         | AI chat assistant               |
| `/about`        | About page                      |
| `/contact`      | Contact page                    |

### Auth Routes
| Route           | Description                     |
|-----------------|---------------------------------|
| `/login`        | User login page                 |
| `/register`     | User registration page          |
| `/profile`      | User profile page               |

### Admin Routes
| Route              | Description                  |
|--------------------|------------------------------|
| `/admin`           | Admin dashboard              |
| `/admin/products`  | Product management           |
| `/admin/users`     | User management              |
| `/admin/settings`  | Admin settings               |

## 🎨 Customization

### Tailwind Configuration
The project uses a custom Tailwind configuration located in `tailwind.config.js`. You can modify:
- Color schemes
- Font families
- Breakpoints
- Dark mode settings

### Styling
Global styles are defined in `src/index.css`. The project supports both light and dark modes automatically based on system preferences.

## 📄 License

This project is private and proprietary.

---

Built with ❤️ using React + Vite
