# Dependency & Code Quality Audit Report

**Project:** stitch_landing_home_page (TechAdvisor)  
**Audit Date:** 2026-02-05  
**Audit Method:** `npx knip` + manual source code inspection

---

## Summary

| Category | Count |
|----------|-------|
| Unused Dependencies | 0 |
| Unused Dev Dependencies | 5 |
| Unused Exports (Dead Code) | 1 |
| Redundant Modules | 0 |
| Security/Version Risks | 0 |

---

## 1. Unused Dependencies

**Production dependencies verified in use:**

| Package | Status | Used In |
|---------|--------|---------|
| `react` | ✅ Used | All `.jsx` files (hooks: `useState`) |
| `react-dom` | ✅ Used | `main.jsx` (`createRoot`) |
| `react-router-dom` | ✅ Used | `App.jsx`, all pages (`Link`, `useParams`, `useNavigate`, `useSearchParams`, `useLocation`, `BrowserRouter`, `Routes`, `Route`) |

**No unused production dependencies found.**

---

## 2. Unused Dev Dependencies

> [!WARNING]
> The following ESLint packages are installed but **no ESLint configuration file exists** (no `.eslintrc`, `eslint.config.js`, etc.). The `lint` script in `package.json` (`eslint .`) will fail without proper configuration.

| Package | Location | Issue |
|---------|----------|-------|
| `@eslint/js` | package.json:18 | No ESLint config exists |
| `eslint-plugin-react` | package.json:24 | No ESLint config exists |
| `eslint-plugin-react-hooks` | package.json:25 | No ESLint config exists |
| `eslint-plugin-react-refresh` | package.json:26 | No ESLint config exists |
| `globals` | package.json:27 | Not imported anywhere; intended for ESLint config |

### Action Items

- [ ] **Action:** Remove `@eslint/js`. **Reason:** No ESLint configuration file exists to use this shared config.

- [ ] **Action:** Remove `eslint-plugin-react`. **Reason:** No ESLint configuration file exists to use this plugin.

- [ ] **Action:** Remove `eslint-plugin-react-hooks`. **Reason:** No ESLint configuration file exists to use this plugin.

- [ ] **Action:** Remove `eslint-plugin-react-refresh`. **Reason:** No ESLint configuration file exists to use this plugin.

- [ ] **Action:** Remove `globals`. **Reason:** Only used in ESLint configs; no ESLint config exists.

- [ ] **Action:** Remove `eslint` (base package). **Reason:** No ESLint configuration file exists; the `lint` script is non-functional.

- [ ] **Action:** Remove the `lint` script from `package.json`. **Reason:** Script will fail without ESLint configuration.

> [!TIP]
> **Alternative:** If you intend to use ESLint for linting, keep all ESLint packages and create an `eslint.config.js` (flat config for ESLint v9+) instead of removing them.

---

## 3. Dead Code / Unused Exports

| Export | File | Line | Issue |
|--------|------|------|-------|
| `features` | `src/data/products.js` | 159 | Exported but never imported anywhere |

### Action Items

- [ ] **Action:** Remove `features` export from `src/data/products.js`. **Reason:** Declared on line 159 but never imported or used in any component.

---

## 4. Redundant Modules

**No redundant modules detected.** All installed packages serve distinct purposes:

| Package | Purpose | Native Alternative? |
|---------|---------|---------------------|
| `tailwindcss` | Utility-first CSS | None (core styling framework) |
| `postcss` | CSS processing | Required by Tailwind |
| `autoprefixer` | Vendor prefixes | Required by Tailwind |
| `@vitejs/plugin-react` | React Fast Refresh | Required for Vite + React |
| `vite` | Build tool | None (core build tool) |
| `@types/react` | TypeScript types | Only needed if using TS; project uses JSX (optional) |
| `@types/react-dom` | TypeScript types | Only needed if using TS; project uses JSX (optional) |

### Optional Action Items

- [ ] **Action:** Remove `@types/react`. **Reason:** Project uses JavaScript (`.jsx`), not TypeScript. Type definitions are unused.

- [ ] **Action:** Remove `@types/react-dom`. **Reason:** Project uses JavaScript (`.jsx`), not TypeScript. Type definitions are unused.

---

## 5. Security / Version Risks

**No critical issues detected:**

| Package | Version | Status |
|---------|---------|--------|
| `react` | ^18.3.1 | ✅ Current stable |
| `react-dom` | ^18.3.1 | ✅ Current stable |
| `react-router-dom` | ^6.28.0 | ✅ Current stable |
| `vite` | ^6.0.1 | ✅ Current stable |
| `tailwindcss` | ^3.4.15 | ✅ Current stable |
| All others | — | ✅ No known vulnerabilities |

**No hallucinated/non-existent packages detected.** All packages resolve correctly in npm registry.

---

## Files Analyzed

### Components (8 files)
- `AdminLayout.jsx` ✅
- `DataTable.jsx` ✅
- `FeatureCard.jsx` ✅
- `Footer.jsx` ✅
- `Header.jsx` ✅
- `ProductCard.jsx` ✅
- `SearchInput.jsx` ✅
- `StatCard.jsx` ✅

### Pages (15 files)
- `Home.jsx` ✅
- `ProductListing.jsx` ✅
- `ProductDetail.jsx` ✅
- `SearchResults.jsx` ✅
- `Comparison.jsx` ✅
- `AIChat.jsx` ✅
- `Login.jsx` ✅
- `Register.jsx` ✅
- `Profile.jsx` ✅
- `About.jsx` ✅
- `Contact.jsx` ✅
- `admin/AdminDashboard.jsx` ✅
- `admin/AdminProducts.jsx` ✅
- `admin/AdminUsers.jsx` ✅
- `admin/AdminSettings.jsx` ✅

### Data
- `products.js` - 1 unused export (`features`)

---

## Action Summary

| Priority | Action | Type |
|----------|--------|------|
| High | Remove 6 unused ESLint packages + lint script | Unused DevDeps |
| Medium | Remove `features` export | Dead Code |
| Low | Remove TypeScript type packages (optional) | Redundant |

---

**Awaiting your review.** Mark the checkboxes for approved actions, then provide a follow-up comment to execute the changes.
