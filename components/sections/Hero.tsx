'use client';

import React from 'react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          <AnimateOnScroll direction="fade-down" delay={0}>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 text-sm font-semibold text-[var(--color-primary)] bg-blue-100 dark:bg-blue-900 rounded-full">
                Welcome to OPDX
              </span>
            </div>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="fade-up" delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text)] mb-6 leading-tight">
              Transform Your Business with
              <span className="block text-[var(--color-primary)] mt-2">
                Intelligent Solutions
              </span>
            </h1>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="fade-up" delay={200}>
            <p className="text-xl md:text-2xl text-[var(--color-text-light)] mb-8 max-w-2xl mx-auto">
              Empower your organization with cutting-edge technology and innovative strategies
              that drive growth and success.
            </p>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="fade-up" delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Get Started
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Learn More
              </Button>
            </div>
          </AnimateOnScroll>
          
          <AnimateOnScroll direction="fade-up" delay={400}>
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-[var(--color-text-light)]">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[var(--color-success)]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Trusted by 1000+ companies</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[var(--color-success)]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>24/7 Support</span>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </Container>
    </section>
  );
};

