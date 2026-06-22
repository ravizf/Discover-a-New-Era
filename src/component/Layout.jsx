import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Home, Search, ShoppingBag, Sparkles } from 'lucide-react';
import Input from './ui/Input';
import Button from './ui/Button';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchText, setSearchText] = useState(queryParam);

  // Sync search input with URL search parameter (e.g. if navigated from home or via back button)
  useEffect(() => {
    setSearchText(queryParam);
  }, [queryParam]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      navigate(`/find?q=${encodeURIComponent(searchText.trim())}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Navbar with glassmorphism */}
      <header className="sticky top-0 z-50 glass border-b border-slate-800/80 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <div className="p-2 bg-indigo-600/10 rounded-lg group-hover:bg-indigo-600/20 border border-indigo-500/20 transition-all duration-300">
              <ShoppingBag className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
            </div>
            <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
              TrendVibe
            </span>
          </Link>

          {/* Search Box Form */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="flex items-center gap-2 max-w-md w-full relative"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="pl-10 pr-4 py-2 w-full text-sm bg-slate-900/50 border-slate-800 focus:border-indigo-500/50"
              />
            </div>
            <Button 
              type="submit" 
              variant="primary" 
              size="sm" 
              className="h-[38px] shrink-0 font-semibold px-4"
            >
              Search
            </Button>
          </form>

          {/* Navigation Links */}
          <nav className="flex items-center gap-2 shrink-0">
            <Link to="/">
              <Button variant="ghost" size="sm" className="flex items-center gap-1.5 font-medium">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/60 py-8 text-center text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>Built with Tailwind CSS v4 & React Router v7</span>
          </div>
          <p>© {new Date().getFullYear()} TrendVibe Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
