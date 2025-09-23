import type { LiveEvent } from "./types";

export const liveShows: LiveEvent[] = [
  {
    id: 1,
    title: "Colección Primavera - Vestidos en Tendencia",
    description:
      "Descubre los vestidos más frescos y modernos de esta temporada. Ana Torres te mostrará cómo combinarlos para todo tipo de ocasión.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=600&fit=crop",
    status: "live",
    startTime: new Date(Date.now() - 600000), // comenzó hace 10 minutos
    duration: 90,
    productCount: 20,
    rating: 4.9,
    category: "fashion",
    host: {
      id: "ana-torres",
      name: "Ana Torres",
      title: "Fashion Stylist",
      avatar: "https://randomuser.me/api/portraits/women/15.jpg",
    },
  },
  {
    id: 2,
    title: "Rebajas Exclusivas - Accesorios de Moda",
    description:
      "Aprovecha descuentos en bolsos, carteras y accesorios exclusivos. David Herrera comparte sus recomendaciones para completar tu outfit.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=600&fit=crop",
    status: "upcoming",
    startTime: new Date(Date.now() + 7200000), // empieza en 2 horas
    duration: 60,
    productCount: 12,
    rating: 4.6,
    category: "fashion",
    host: {
      id: "david-herrera",
      name: "David Herrera",
      title: "Fashion Blogger",
      avatar: "https://randomuser.me/api/portraits/men/23.jpg",
    },
  },
  {
    id: 3,
    title: "Colección Casual - Looks para el día a día",
    description:
      "Conoce la nueva colección casual perfecta para tu rutina. Camila Sánchez presenta prendas cómodas y con mucho estilo.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800&h=600&fit=crop",
    status: "ended",
    startTime: new Date(Date.now() - 10800000), // terminó hace 3 horas
    duration: 75,
    productCount: 18,
    rating: 4.8,
    category: "fashion",
    host: {
      id: "camila-sanchez",
      name: "Camila Sánchez",
      title: "Fashion Influencer",
      avatar: "https://randomuser.me/api/portraits/women/40.jpg",
    },
  },
];
