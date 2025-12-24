'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold text-[var(--color-primary)]">
              OPDX
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
            >
              Features
            </a>
            <a
              href="#about"
              className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
            >
              Contact
            </a>
            <Button variant="primary" size="md">
              Get Started
            </Button>
          </div>
          
          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              Menu
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

