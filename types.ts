import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  features: string[];
  icon: React.ReactNode;
}

export interface QuoteData {
  clientName: string;
  projectName: string;
  date: string;
  totalAmount: number;
  services: ServiceItem[];
}

export interface TimelineStep {
  phase: string;
  duration: string;
  deliverables: string[];
}
