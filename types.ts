
import React from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

export interface CardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
}

export interface TestimonialProps {
  name: string;
  role: string;
  content: string;
  imageUrl?: string;
}

export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
}
