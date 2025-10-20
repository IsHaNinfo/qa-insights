// components/Header.tsx
"use client";

import { Search, Menu, Sun, Moon, Zap } from 'lucide-react';
import { useDarkMode } from '@/hooks/useDarkMode';

const navLinks = [
  {name: 'Home', href: '/'},
  { name: 'QA Blogs', href: 'qa-blogs' },
  { name: 'Testing Methods', href: 'testing-methods' },
  { name: 'Tools', href: 'tools' },
];

export const Header = () => {
  const [theme, toggleTheme] = useDarkMode();

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-700 px-6 md:px-10 py-3 h-14 md:h-16 sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 text-gray-900 dark:text-white">
          {/* Logo Icon */}
          <Zap className="size-6 text-primary" />
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">QA Insights</h2>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a key={link.name} className="text-sm font-medium hover:text-primary dark:hover:text-primary" href={link.href}>
              {link.name}
            </a>
          ))}
        </nav>
      </div>
      {/* Search Bar 
      <div className="flex items-center gap-4">
        
        <label className="relative hidden sm:flex items-center">
          <Search className="absolute left-3 size-5 text-gray-500 dark:text-gray-400" />
          <input
            className="form-input w-40 md:w-56 h-10 rounded-lg border-gray-300 dark:border-gray-600 bg-background-light dark:bg-gray-700 focus:border-primary focus:ring-primary pl-10 text-sm"
            placeholder="Search"
            type="text"
          />
        </label>

        
        <button
          className="flex items-center justify-center rounded-lg h-10 w-10 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 transition-colors"
          onClick={() => toggleTheme()}
          aria-label="Toggle Dark Mode"
        >
          {theme === 'dark' ? <Sun className="size-6" /> : <Moon className="size-6" />}
        </button>

        {/* Mobile Menu Button 
        <button className="md:hidden flex items-center justify-center rounded-lg h-10 w-10 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
          <Menu className="size-6" />
        </button>
      </div>*/}
    </header>
  );
};