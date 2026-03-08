
import React from 'react';
import { Palette, Globe, FileText } from 'lucide-react';
import { ServiceItem, TimelineStep } from './types';

export const QUOTE_DATA = {
  clientName: "Mary Peppins",
  projectName: "Pack Identidad + Web + Carta – Mary Peppins",
  date: "Marzo 2024",
  packPrice: 3800,
};

export interface EnhancedServiceItem extends ServiceItem {
  color: string;
  glowColor: string;
  tag: string;
}

export const SERVICES: EnhancedServiceItem[] = [
  {
    id: 'logotipo',
    title: 'Logotipo (Básico)',
    description: 'Identidad visual esencial para destacar en el sector gastronómico.',
    price: 0, // Price is part of the pack
    tag: 'BRANDING',
    color: '#FF6958',
    glowColor: 'rgba(255, 105, 88, 0.15)',
    features: [
      '3 propuestas de logotipo iniciales',
      '1 propuesta final con 1 ronda de ajustes',
      'Carta de colores (paleta principal + secundaria)',
      'Tipografías recomendadas para web y redes',
      'Entrega en formatos vectoriales (SVG, PDF, AI/EPS)',
      'PNG en alta resolución con fondo transparente'
    ],
    icon: <Palette className="w-8 h-8 text-[#FF6958]" />
  },
  {
    id: 'web-premium',
    title: 'Web (Premium Funcional)',
    description: 'Web limpia, rápida y orientada a reservas para maximizar la conversión.',
    price: 0, // Price is part of the pack
    tag: 'DIGITAL PRESENCE',
    color: '#9F7AEA', 
    glowColor: 'rgba(159, 122, 234, 0.15)',
    features: [
      'Diseño + desarrollo web premium (Home, Carta, Contacto)',
      'Optimización SEO base (Estructura, Metas, Imágenes)',
      'SEO local básico (Google Maps y NAP)',
      'Módulo de reservas integrado (Formulario o Externo)',
      'Módulo de menús editables y especiales',
      'Conexión directa con WhatsApp',
      'Integración de reseñas de Google',
      'Secciones: Sobre nosotros y Galería'
    ],
    icon: <Globe className="w-8 h-8 text-[#9F7AEA]" />
  },
  {
    id: 'carta-diseno',
    title: 'Carta (Diseño Gráfico)',
    description: 'Diseño gráfico de carta principal con sistema de alérgenos.',
    price: 0, // Price is part of the pack
    tag: 'GRAPHIC DESIGN',
    color: '#4FD1C5',
    glowColor: 'rgba(79, 209, 197, 0.15)',
    features: [
      'Diseño gráfico de carta principal con alérgenos',
      'Maquetación clara, estética y profesional',
      'Sistema de iconos de alérgenos personalizado',
      'PDF listo para imprimir en alta calidad',
      'PDF digital optimizado para WhatsApp / QR',
      'Archivo editable (según herramienta acordada)'
    ],
    icon: <FileText className="w-8 h-8 text-[#4FD1C5]" />
  }
];

export const TIMELINE: TimelineStep[] = [
  {
    phase: "Identidad y Concepto",
    duration: "Semana 1",
    deliverables: ["Propuestas de Logo", "Paleta de Colores", "Estructura Web"]
  },
  {
    phase: "Diseño y Desarrollo",
    duration: "Semana 2-3",
    deliverables: ["Diseño Web UI", "Maquetación de Carta", "Copys Gastronómicos"]
  },
  {
    phase: "Lanzamiento",
    duration: "Semana 4",
    deliverables: ["Publicación Web", "Entrega de Archivos", "Activación de Reservas"]
  }
];
