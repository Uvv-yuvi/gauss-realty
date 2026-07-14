export interface Property {
  id: string;
  title: string;
  description: string;
  address: string;
  city: string;
  state: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  thumbnail_url: string;
  agent_name: string;
  agent_email?: string;
  splat_url?: string;
  tour_status?: string;
}

export interface DemoTour {
  title: string;
  splatUrl: string;
}

export const DEMO_PROPERTIES: Property[] = [
  {
    id: 'demo-1',
    title: 'Skyline Penthouse',
    description: 'Breathtaking panoramic city views from every room. This ultra-modern penthouse features floor-to-ceiling windows, a private rooftop terrace, and a chef\'s kitchen with Miele appliances. The open-plan living space flows seamlessly to a 1,200 sq ft wraparound terrace with 360° city views.',
    address: '1200 Skyview Blvd, PH-01',
    city: 'San Francisco',
    state: 'CA',
    price: 4850000,
    bedrooms: 3,
    bathrooms: 3.5,
    area_sqft: 3200,
    thumbnail_url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=90',
    agent_name: 'Alexandra Chen',
    agent_email: 'alex.chen@gaussrealty.com',
    tour_status: 'ready',
    splat_url: 'https://huggingface.co/cakewalk/splat-data/resolve/main/nike.splat',
  },
  {
    id: 'demo-2',
    title: 'Coastal Villa',
    description: 'Perched on the Pacific Palisades with direct beach access. Mediterranean villa blending indoor and outdoor living seamlessly. Designed by award-winning architect Marco Rossi.',
    address: '88 Pacific Crest Drive',
    city: 'Malibu',
    state: 'CA',
    price: 7200000,
    bedrooms: 5,
    bathrooms: 6,
    area_sqft: 6400,
    thumbnail_url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&q=90',
    agent_name: 'Marco Williams',
    agent_email: 'marco.w@gaussrealty.com',
    tour_status: 'ready',
    splat_url: 'https://huggingface.co/cakewalk/splat-data/resolve/main/nike.splat',
  },
  {
    id: 'demo-3',
    title: 'Urban Loft — SoHo',
    description: 'A raw industrial loft transformed into a sophisticated urban dwelling. Exposed brick, 14-ft ceilings, original timber beams, and a wraparound terrace above the Manhattan skyline.',
    address: '340 West Broadway, Floor 5',
    city: 'New York',
    state: 'NY',
    price: 3100000,
    bedrooms: 2,
    bathrooms: 2,
    area_sqft: 2800,
    thumbnail_url: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&q=90',
    agent_name: 'Sarah Mitchell',
    agent_email: 'sarah.m@gaussrealty.com',
  },
  {
    id: 'demo-4',
    title: 'Desert Modern Estate',
    description: 'Desert contemporary masterpiece with infinity pool overlooking Red Rock Canyon. Solar-powered smart home systems and a private wellness spa.',
    address: '4500 Canyon View Road',
    city: 'Scottsdale',
    state: 'AZ',
    price: 2400000,
    bedrooms: 4,
    bathrooms: 4.5,
    area_sqft: 5100,
    thumbnail_url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=90',
    agent_name: 'James Rivera',
    agent_email: 'james.r@gaussrealty.com',
    tour_status: 'ready',
    splat_url: 'https://huggingface.co/cakewalk/splat-data/resolve/main/nike.splat',
  },
  {
    id: 'demo-5',
    title: 'Greenwich Village Townhouse',
    description: 'Beautifully restored 19th-century brownstone with modern interiors. Private garden, a stunning library, and a rooftop deck with skyline views.',
    address: '12 Bedford Street',
    city: 'New York',
    state: 'NY',
    price: 5700000,
    bedrooms: 4,
    bathrooms: 3.5,
    area_sqft: 4200,
    thumbnail_url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=90',
    agent_name: 'Emily Watson',
    agent_email: 'emily.w@gaussrealty.com',
  },
  {
    id: 'demo-6',
    title: 'Mountain Retreat',
    description: 'Ski-in / ski-out access in Aspen. Vaulted ceilings with exposed Douglas fir beams, a stone fireplace, and a heated outdoor deck with mountain panoramas.',
    address: '900 Alpine Way',
    city: 'Aspen',
    state: 'CO',
    price: 9800000,
    bedrooms: 6,
    bathrooms: 7,
    area_sqft: 8500,
    thumbnail_url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=90',
    agent_name: 'David Park',
    agent_email: 'david.p@gaussrealty.com',
    tour_status: 'ready',
    splat_url: 'https://huggingface.co/cakewalk/splat-data/resolve/main/nike.splat',
  },
];

export const DEMO_PROPERTIES_MAP: Record<string, Property> = DEMO_PROPERTIES.reduce(
  (acc, prop) => {
    acc[prop.id] = prop;
    return acc;
  },
  {} as Record<string, Property>
);

export const DEMO_TOURS: Record<string, DemoTour> = DEMO_PROPERTIES.filter(
  (p) => p.tour_status === 'ready' && p.splat_url
).reduce((acc, p) => {
  acc[p.id] = { title: p.title, splatUrl: p.splat_url! };
  return acc;
}, {} as Record<string, DemoTour>);
