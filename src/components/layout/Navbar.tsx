'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, BarChart3 } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="glass-navbar sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-accent-primary p-2 rounded-xl group-hover:scale-110 transition-all duration-300 shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-semibold text-accent-primary">
              FlashPrep
            </span>
          </Link>

          {/* Navigation Links & Theme Toggle */}
          <div className="flex items-center space-x-6">
            <div className="flex space-x-6">
            <Link
              href="/"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                pathname === '/'
                  ? 'glass-pill-cyan text-white'
                  : 'text-secondary hover:text-accent-primary hover:bg-white/5'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Decks</span>
            </Link>
            <Link
              href="/progress"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                pathname === '/progress'
                  ? 'glass-pill-green text-white'
                  : 'text-secondary hover:text-accent-secondary hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Progress</span>
            </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
