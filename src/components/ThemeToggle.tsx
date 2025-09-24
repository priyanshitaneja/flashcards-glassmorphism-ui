'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      onClick={toggleTheme}
      className="glass-pill-theme flex items-center space-x-3 px-4 py-2 rounded-full transition-all duration-300 hover:scale-105"
      aria-label="Toggle theme"
    >
      {/* Animated pill switch */}
      <div className={`w-10 h-5 rounded-full relative transition-all duration-300 ${
        theme === 'dark' 
          ? 'bg-accent-primary shadow-inner' 
          : 'bg-accent-secondary shadow-inner'
      }`}>
        <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform duration-300 shadow-sm ${
          theme === 'dark' ? 'translate-x-5' : 'translate-x-0.5'
        }`} />
      </div>
      
      {/* Theme icon */}
      <div className="flex items-center">
        {theme === 'dark' ? (
          <Moon className="w-4 h-4 text-accent-secondary" />
        ) : (
          <Sun className="w-4 h-4 text-accent-primary" />
        )}
      </div>
    </button>
  );
}
