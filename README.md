📚 Yeahub Questions - Interactive Q&A Platform

A modern, highly scalable React application for browsing, filtering, and studying technical interview questions. Built with a focus on clean architecture, deep URL synchronization, and a seamless user experience.

🚀 Tech Stack

    Core: React 19, TypeScript, Vite

    State & Data Fetching: Redux Toolkit (RTK Query)

    Routing: React Router v8 (Data Router)

    Styling: CSS Modules, CSS Variables (Design Tokens)

    Architecture: Feature-Sliced Design (FSD)

    Deployment: Vercel (configured with proxy rewrites)

🏗️ Architecture & Methodology

The project strictly follows Feature-Sliced Design (FSD) to ensure maintainability and scalability.

    Layers: The codebase is divided into app, pages, widgets, features, entities, and shared.

    Path Aliases: Uses the @ alias (e.g., @/shared/ui) for clean, absolute imports.

    Deployment Ready: Includes a vercel.json configuration to handle SPA routing and CORS proxy rewrites for the backend API.

💎 Key Architectural Solutions

    Route Constants (ROUTE): A centralized routing map in shared/routing prevents "magic string" typos and makes refactoring URLs effortless.

    Icon Registry (Icon): All SVG components are exported through a single dictionary in shared/assets. This allows for dynamic icon rendering by string name while maintaining perfect tree-shaking.

    URL as the Single Source of Truth: All filters, search queries, and pagination states are synced directly to the URL. This makes every page state bookmarkable and shareable.

🧠 React Patterns Used

    Render Props & Generics (in Accordion): The Accordion is completely agnostic to the data it renders. It uses TypeScript Generics (<T extends AccordionBaseItem>) and a renderContent prop, allowing it to manage open/close state for Questions, Skills, or any future entities.

    Adapter Pattern (in ExpandableFilter, SimpleFilter): Raw entities (like SpecializationType) are mapped into a simplified FilterOption shape ({ id, title, value }) before hitting the UI layer. This completely eliminates complex TypeScript generics from the UI components.

    Compound Components (in KeywordsFilter): The component handles both single tag clicks (navigates to one keyword) and container clicks (navigates to all keywords), using e.stopPropagation() to manage event bubbling elegantly.

    Portals (in Drawer): The mobile Drawer is rendered via createPortal directly into document.body. This prevents CSS overflow: hidden or transform traps from parent layouts and guarantees it sits above all other z-indexes.

    Controlled Components (in SearchInput): A pure "dumb" UI component that delegates all state management to its parent.

    Error Boundaries (in ErrorMessage): Leverages React Router's errorElement to catch rendering and loader errors gracefully, featuring a special ErrorMessageDev variant that reveals stack traces in production for debugging.

🪝 Custom Hooks

The application logic is heavily decoupled using custom hooks, grouped by their domain:

🎨 UI & State Management

    useFlag: A tiny state machine for boolean toggles (open, close, toggle), ensuring stable function references.

    useDebounce: Delays execution (used in the search bar to prevent API spam).

    usePrevious: Tracks the previous value of a state/prop across renders.

🖱️ DOM & Interactions

    useClickOutsideAndEscape: Detects clicks outside a referenced element or the Escape key press. Supports multiple refs (useful for ignoring the toggle button).

    useLockBodyScroll: Prevents background scrolling when a modal/drawer is open. Includes layout-shift compensation for scrollbars.

    useDrawer, useBurgerMenu, useDropdownMenu: Encapsulate the refs, state, and click-outside logic for specific UI widgets, keeping components clean.

🔗 Routing & URL Management

    useHandleSearchParams: A wrapper around React Router's setSearchParams that safely handles bulk updates, deletions, and replace vs push history states.

    useReadableURL: A purely cosmetic hook that replaces encoded commas (%2C) with literal commas in the address bar for better readability.

    useFilterSkills: Manages the complex toggle logic (add/remove, numeric sorting, preserving URL state) for multi-select skill filters.

📝 Formatting & Rendering

    useMarkdownFormat: Parses Markdown using marked and sanitizes it with DOMPurify. It also strips out backend-injected inline styles that break production builds.

    useCodeBlockStyling: A DOM-mutation hook that finds <pre> tags inside rendered HTML and injects custom "Copy" buttons and styling wrappers.

✨ Key Features

    Smart Filtering: Filter by specialization, skills, complexity, rate, and keywords. All logic is synced to the URL.

    Dual-Mode Search: Search strictly by question titles, or expand the search to include descriptions.

    Dynamic Page Titles: The <title> tag and the page header dynamically update based on the selected specialization.

    Markdown Support: Beautifully rendered answers with syntax-highlighted code blocks and a "Copy to clipboard" button.

    Responsive Design: A fully functional desktop view with sidebars, and a mobile view utilizing drawers, dropdowns, and a burger menu.

    Graceful Loading States: Custom skeleton components for initial page loads, top progress bars for background re-fetches, and user-friendly "Not Found" / "Error" states.

    Prev/Next Navigation: Users can seamlessly navigate between questions on the same page without returning to the list, preserving their scroll position and filters.

🛠️ Getting Started

    Clone the repository:
    bash

    git clone https://github.com/yourusername/yeahub.git

    Install dependencies:
    bash

    npm install

    Run the development server:
    bash

    npm run dev

    Open http://localhost:3000 in your browser.

(Note: The Vite dev server is configured with a proxy to bypass CORS issues when communicating with the external API).
