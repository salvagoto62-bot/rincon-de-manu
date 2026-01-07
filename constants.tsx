import React from 'react';
import { 
  Palette, Code, Globe, MapPin, Search, Smartphone, RefreshCw, 
  Zap, Share2, Mail, Server, Lock, Database, Headphones
} from 'lucide-react';
import { ServiceItem, DishItem, Testimonial } from './types';

export const SERVICES: ServiceItem[] = [
  { id: '1', title: 'Diseño web profesional', description: 'Interfaces modernas y elegantes para cautivar a tu audiencia.', icon: 'Palette' },
  { id: '2', title: 'Desarrollo web a medida', description: 'Soluciones robustas programadas desde cero para tus necesidades.', icon: 'Code' },
  { id: '3', title: 'Webs corporativas', description: 'Presencia digital de alto nivel para tu empresa o marca.', icon: 'Globe' },
  { id: '4', title: 'Webs para negocios locales', description: 'Especializados en digitalizar el sector hostelero de Sevilla.', icon: 'MapPin' },
  { id: '5', title: 'Optimización SEO', description: 'Aparece en los primeros puestos de Google de forma orgánica.', icon: 'Search' },
  { id: '6', title: 'SEO local (Google Maps)', description: 'Que te encuentren fácilmente en el código 41020 de Sevilla.', icon: 'MapPin' },
  { id: '7', title: 'Diseño responsive', description: 'Tu web se verá perfecta en cualquier móvil, tablet o PC.', icon: 'Smartphone' },
  { id: '8', title: 'Mantenimiento web', description: 'Nos encargamos de que todo funcione siempre correctamente.', icon: 'RefreshCw' },
  { id: '9', title: 'Rediseño web', description: 'Actualizamos tu vieja página con las últimas tendencias.', icon: 'Zap' },
  { id: '10', title: 'Velocidad y optimización', description: 'Tiempos de carga mínimos para no perder ningún cliente.', icon: 'Zap' },
  { id: '11', title: 'Integración con RRSS', description: 'Conecta tu web con Instagram, Facebook y TikTok.', icon: 'Share2' },
  { id: '12', title: 'Formularios de contacto', description: 'Canales de comunicación directa y eficiente con tus usuarios.', icon: 'Mail' },
  { id: '13', title: 'Hosting y dominio', description: 'Gestión integral del alojamiento y nombre de tu web.', icon: 'Server' },
  { id: '14', title: 'Seguridad web (SSL)', description: 'Protección avanzada y certificados de seguridad incluidos.', icon: 'Lock' },
  { id: '15', title: 'Copias de seguridad', description: 'Tus datos siempre a salvo con backups automáticos.', icon: 'Database' },
  { id: '16', title: 'Asesoramiento digital', description: 'Te guiamos paso a paso en tu transformación digital.', icon: 'Headphones' }
];

export const MENU_ITEMS: DishItem[] = [
  { id: 't1', name: 'Jamón Ibérico de Bellota', category: 'Tapas', price: '16.00€', image: 'https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?auto=format&fit=crop&q=80&w=800' },
  { id: 't2', name: 'Salmorejo Sevillano', category: 'Tapas', price: '5.50€', image: 'https://images.unsplash.com/photo-1547928576-a4a33237bec3?auto=format&fit=crop&q=80&w=800' },
  { id: 'd1', name: 'Mollete con Aceite y Tomate', category: 'Desayunos', price: '3.50€', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=800' },
  { id: 'c1', name: 'Cruzcampo de Barril', category: 'Cervezas', price: '2.50€', image: 'https://images.unsplash.com/photo-1538944513120-53000965adac?auto=format&fit=crop&q=80&w=800' },
  { id: 'p1', name: 'Carrillada al Pedro Ximénez', category: 'Platos Caseros', price: '14.00€', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800' }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 'r1', author: 'Antonio García', comment: 'El mejor sitio para desayunar en el barrio. El trato es familiar y la comida excelente.', rating: 5 },
  { id: 'r2', author: 'María L.', comment: 'Una parada obligatoria en Sevilla. Las tapas son únicas.', rating: 5 }
];

export const getIconComponent = (name: string) => {
  const icons: Record<string, any> = {
    Palette, Code, Globe, MapPin, Search, Smartphone, RefreshCw, Zap, Share2, Mail, Server, Lock, Database, Headphones
  };
  const Icon = icons[name] || Globe;
  return <Icon className="w-10 h-10 text-andaluz-terracotta mb-4" />;
};