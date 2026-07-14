-- ============================================================
--  Gauss Real Estate Platform — Sample Seed Data
-- ============================================================

INSERT INTO properties (title, description, address, city, state, price, bedrooms, bathrooms, area_sqft, thumbnail_url, agent_name, agent_email)
VALUES
(
  'Skyline Penthouse',
  'Breathtaking panoramic city views from every room. This ultra-modern penthouse features floor-to-ceiling windows, a private rooftop terrace, and a chef''s kitchen with Miele appliances.',
  '1200 Skyview Blvd, PH-01',
  'San Francisco', 'CA',
  4850000, 3, 3.5, 3200,
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  'Alexandra Chen', 'alex.chen@gaussrealty.com'
),
(
  'Coastal Villa',
  'Perched on the Pacific Palisades with direct beach access. Designed by award-winning architect Marco Rossi, this Mediterranean villa blends indoor and outdoor living seamlessly.',
  '88 Pacific Crest Drive',
  'Malibu', 'CA',
  7200000, 5, 6.0, 6400,
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80',
  'Marco Williams', 'marco.w@gaussrealty.com'
),
(
  'Urban Loft — SoHo',
  'A raw industrial loft transformed into a sophisticated urban dwelling. Exposed brick, 14-ft ceilings, original timber beams, and a wraparound terrace above the Manhattan skyline.',
  '340 West Broadway, Floor 5',
  'New York', 'NY',
  3100000, 2, 2.0, 2800,
  'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80',
  'Sarah Mitchell', 'sarah.m@gaussrealty.com'
),
(
  'Desert Modern Estate',
  'A masterclass in desert contemporary architecture. Infinity pool overlooking Red Rock Canyon, solar-powered smart home systems, and a private wellness spa.',
  '4500 Canyon View Road',
  'Scottsdale', 'AZ',
  2400000, 4, 4.5, 5100,
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
  'James Rivera', 'james.r@gaussrealty.com'
),
(
  'Greenwich Village Townhouse',
  'A beautifully restored 19th-century brownstone with modern interiors. Private garden, a stunning library, and a rooftop deck with skyline views.',
  '12 Bedford Street',
  'New York', 'NY',
  5700000, 4, 3.5, 4200,
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
  'Emily Watson', 'emily.w@gaussrealty.com'
),
(
  'Mountain Retreat',
  'Ski-in / ski-out access from this stunning mountain lodge. Vaulted ceilings with exposed Douglas fir beams, a stone fireplace, and a heated outdoor deck with mountain views.',
  '900 Alpine Way',
  'Aspen', 'CO',
  9800000, 6, 7.0, 8500,
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
  'David Park', 'david.p@gaussrealty.com'
);

-- Link the first property to the public demo splat file
INSERT INTO virtual_tours (property_id, splat_url, status)
SELECT id, 'https://huggingface.co/datasets/dylanebert/3dgs/resolve/main/nike.splat', 'ready'
FROM properties
WHERE title = 'Skyline Penthouse';
