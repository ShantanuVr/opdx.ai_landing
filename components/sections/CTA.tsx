'use client';

import React from 'react';
import { Section } from '../ui/Section';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export const CTA: React.FC = () => {
  return (
    <Section background="gradient" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10"></div>
      <Container className="relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of companies already using OPDX to transform their business.
            Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-[var(--color-primary)] hover:bg-gray-100"
            >
              Start Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};

