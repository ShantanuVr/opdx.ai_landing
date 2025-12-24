'use client';

import React from 'react';
import { Section, SectionHeader } from '../ui/Section';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';

const stats = [
  { value: '1000+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '24/7', label: 'Support' },
  { value: '50+', label: 'Countries' },
];

export const About: React.FC = () => {
  return (
    <Section id="about" background="default">
      <SectionHeader
        title="About OPDX"
        subtitle="Who We Are"
        description="We're on a mission to empower businesses with innovative technology solutions"
        align="center"
      />
      
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">
              Innovation Meets Excellence
            </h3>
            <p className="text-[var(--color-text-light)] mb-4 text-lg">
              At OPDX, we believe in the power of technology to transform businesses.
              Our platform combines cutting-edge innovation with user-friendly design
              to deliver solutions that drive real results.
            </p>
            <p className="text-[var(--color-text-light)] text-lg">
              With years of experience and a dedicated team of experts, we're committed
              to helping you achieve your goals and exceed your expectations.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <div className="text-4xl font-bold text-[var(--color-primary)] mb-2">
                  {stat.value}
                </div>
                <div className="text-[var(--color-text-light)]">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

