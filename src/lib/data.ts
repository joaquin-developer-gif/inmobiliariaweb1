export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  image: string;
  area: string;
  features: string[];
  type: "Venta" | "Alquiler";
  neighborhood: string;
}

export const PROPERTIES: Property[] = [
  {
    id: "alvear-tower",
    title: "Penthouse Alvear Tower",
    location: "Puerto Madero, CABA",
    neighborhood: "Puerto Madero",
    price: "USD 9.500.000",
    image: "/properties/alvear-tower.png",
    area: "540 m²",
    features: ["Piso Completo", "Vista al Río", "Seguridad 24hs", "Amenities Premium"],
    type: "Venta",
  },
  {
    id: "forum-madero",
    title: "Residence Forum Madero",
    location: "Puerto Madero, CABA",
    neighborhood: "Puerto Madero",
    price: "USD 749.000",
    image: "/properties/forum-madero.png",
    area: "145 m²",
    features: ["3 Ambientes", "Vista a Reserva", "Cochera Fija"],
    type: "Venta",
  },
  {
    id: "nordelta-waterfront",
    title: "Villa Los Puentes Waterfront",
    location: "Nordelta, Tigre",
    neighborhood: "Nordelta",
    price: "USD 1.200.000",
    image: "/properties/nordelta-waterfront.png",
    area: "310 m²",
    features: ["3 Dormitorios", "Salida al Canal", "Piscina Infinity"],
    type: "Venta",
  },
  {
    id: "palermo-chico-mansion",
    title: "Mansión Palacio Francés",
    location: "Palermo Chico, CABA",
    neighborhood: "Palermo Chico",
    price: "USD 12.000.000",
    image: "/properties/palermo-chico.png",
    area: "850 m²",
    features: ["Estilo Francés", "5 Dormitorios", "Jardín Privado", "Cava"],
    type: "Venta",
  },
  {
    id: "ph-recoleta-loft",
    title: "PH Luxury Loft Recoleta",
    location: "Recoleta, CABA",
    neighborhood: "Recoleta",
    price: "USD 320.000",
    image: "/properties/recoleta-loft.png",
    area: "120 m²",
    features: ["Estilo Industrial", "Terrazza Propia", "Remodelado"],
    type: "Venta",
  },
];

export const AGENCY_INFO = {
  name: "Horizonte Propiedades",
  address: "Alicia Moreau de Justo 740, Puerto Madero, CABA",
  phone: "+54 9 358 4196481",
  whatsapp: "+54 9 358 4196481",
  email: "[horizonte_propiedades@gmail.com]",
  socials: {
    instagram: "https://instagram.com/horizonte_propiedades",
    facebook: "https://facebook.com/horizonte_propiedades",
    linkedin: "https://linkedin.com/company/horizonte_propiedades",
  },
  slogans: {
    primary: "Donde el servicio se convierte en experiencia",
    secondary: "Redefiniendo el lujo con sello propio",
    lifestyle: "Hacemos del lujo tu forma de vivir",
  },
  mission: "Ofrecemos un servicio boutique donde cada detalle importa y cada cliente es único. Combinamos tecnología innovadora con una red global de expertos para conectar propiedades icónicas con los compradores más prestigiosos del mundo.",
};
