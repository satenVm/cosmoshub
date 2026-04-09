const NASA_KEY = process.env.NEXT_PUBLIC_NASA_API_KEY || 'DEMO_KEY';
const NASA_BASE = 'https://api.nasa.gov';

export async function getAPOD(count?: number) {
  const url = count
    ? `${NASA_BASE}/planetary/apod?api_key=${NASA_KEY}&count=${count}`
    : `${NASA_BASE}/planetary/apod?api_key=${NASA_KEY}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('NASA APOD fetch failed');
  return res.json();
}

export async function getISS() {
  const res = await fetch('https://api.wheretheiss.at/v1/satellites/25544', {
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error('ISS fetch failed');
  return res.json();
}

export async function getNearEarthObjects() {
  const today = new Date().toISOString().split('T')[0];
  const url = `${NASA_BASE}/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${NASA_KEY}`;
  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('NEO fetch failed');
  return res.json();
}

export const PLANETS = [
  {
    id: 'mercury', name: 'Mercury', color: '#A89C8C', glow: '',
    distance: '57.9M km', moons: 0, diameter: '4,879 km',
    dayLength: '58.6 Earth days', yearLength: '88 days',
    temp: '-180°C to 430°C', description: 'The smallest planet and closest to the Sun. Mercury has no atmosphere to retain heat, creating extreme temperature swings.',
    gradient: 'radial-gradient(circle at 35% 35%, #A89C8C, #5A5046)',
  },
  {
    id: 'venus', name: 'Venus', color: '#E8C584', glow: 'rgba(232,197,132,0.4)',
    distance: '108.2M km', moons: 0, diameter: '12,104 km',
    dayLength: '243 Earth days', yearLength: '225 days',
    temp: '465°C avg', description: 'The hottest planet in the solar system. Venus has a thick atmosphere of CO₂ that creates a runaway greenhouse effect.',
    gradient: 'radial-gradient(circle at 35% 35%, #E8C584, #C17A2A)',
  },
  {
    id: 'earth', name: 'Earth', color: '#4B9CD3', glow: 'rgba(75,156,211,0.5)',
    distance: '149.6M km', moons: 1, diameter: '12,742 km',
    dayLength: '24 hours', yearLength: '365.25 days',
    temp: '15°C avg', description: 'Our home. The only known planet to harbor life, with liquid water on its surface and a protective magnetic field.',
    gradient: 'radial-gradient(circle at 35% 35%, #4B9CD3, #1A5F7A)',
  },
  {
    id: 'mars', name: 'Mars', color: '#C1440E', glow: 'rgba(193,68,14,0.4)',
    distance: '227.9M km', moons: 2, diameter: '6,779 km',
    dayLength: '24.6 hours', yearLength: '687 days',
    temp: '-60°C avg', description: 'The Red Planet. Currently explored by Perseverance rover. Home to Olympus Mons — the tallest volcano in the solar system.',
    gradient: 'radial-gradient(circle at 35% 35%, #C1440E, #8B2500)',
  },
  {
    id: 'jupiter', name: 'Jupiter', color: '#C9A96E', glow: 'rgba(201,169,110,0.3)',
    distance: '778.5M km', moons: 95, diameter: '139,820 km',
    dayLength: '9.9 hours', yearLength: '11.9 years',
    temp: '-110°C avg', description: 'The largest planet. Jupiter\'s Great Red Spot is a storm that has raged for over 350 years. It has 95 known moons.',
    gradient: 'radial-gradient(circle at 35% 35%, #C9A96E, #8B6914)',
  },
  {
    id: 'saturn', name: 'Saturn', color: '#D4B896', glow: 'rgba(212,184,150,0.3)',
    distance: '1.43B km', moons: 146, diameter: '116,460 km',
    dayLength: '10.7 hours', yearLength: '29.5 years',
    temp: '-140°C avg', description: 'The ringed giant. Saturn\'s rings are made of ice and rock, spanning 282,000 km. It\'s the least dense planet — it could float on water.',
    gradient: 'radial-gradient(circle at 35% 35%, #D4B896, #9A7B4F)',
    hasRings: true,
  },
  {
    id: 'uranus', name: 'Uranus', color: '#7DE8E8', glow: 'rgba(125,232,232,0.3)',
    distance: '2.87B km', moons: 28, diameter: '50,724 km',
    dayLength: '17.2 hours', yearLength: '84 years',
    temp: '-195°C avg', description: 'The ice giant. Uranus rotates on its side with a 98° axial tilt. Its blue-green color comes from methane in the atmosphere.',
    gradient: 'radial-gradient(circle at 35% 35%, #7DE8E8, #2E8B8B)',
  },
  {
    id: 'neptune', name: 'Neptune', color: '#4169E1', glow: 'rgba(65,105,225,0.4)',
    distance: '4.5B km', moons: 16, diameter: '49,244 km',
    dayLength: '16.1 hours', yearLength: '165 years',
    temp: '-200°C avg', description: 'The windiest planet. Neptune has storms reaching 2,100 km/h. It was mathematically predicted before being observed.',
    gradient: 'radial-gradient(circle at 35% 35%, #4169E1, #1A237E)',
  },
];

export const MISSIONS = [
  {
    id: 'perseverance',
    name: 'Perseverance Rover',
    status: 'active',
    target: 'Mars',
    launched: 'July 30, 2020',
    agency: 'NASA',
    progress: 78,
    description: 'Exploring Mars\' Jezero Crater, collecting rock samples and searching for signs of ancient microbial life.',
    highlights: [
      'Collected 23 rock core samples',
      'Deployed Ingenuity helicopter',
      'Detected ancient river delta',
      'Produced oxygen from CO₂',
    ],
  },
  {
    id: 'jwst',
    name: 'James Webb Space Telescope',
    status: 'active',
    target: 'L2 Orbit',
    launched: 'December 25, 2021',
    agency: 'NASA/ESA/CSA',
    progress: 95,
    description: 'Peering 13.6 billion light-years into the past, revealing the universe\'s first galaxies.',
    highlights: [
      'Imaged galaxies from 600M years post-Big Bang',
      'Detected water vapor on exoplanets',
      'Revealed Pillars of Creation in IR',
      'Studying dark matter distribution',
    ],
  },
  {
    id: 'artemis',
    name: 'Artemis III',
    status: 'planned',
    target: 'Moon (South Pole)',
    launched: '2026 (planned)',
    agency: 'NASA',
    progress: 62,
    description: 'Returning humans to the lunar surface — including the first woman and person of color on the Moon.',
    highlights: [
      'SpaceX Starship HLS selected',
      'Orion capsule tested (Artemis I)',
      'Astronaut crew selected',
      'Lunar Gateway in development',
    ],
  },
  {
    id: 'europa-clipper',
    name: 'Europa Clipper',
    status: 'enroute',
    target: 'Europa (Jupiter Moon)',
    launched: 'October 14, 2024',
    agency: 'NASA',
    progress: 12,
    description: 'Investigating Europa\'s subsurface ocean — a prime candidate for extraterrestrial life.',
    highlights: [
      'Will make 49 close flybys',
      'Arrives at Jupiter 2030',
      'Carries mass spectrometer',
      'Ice-penetrating radar aboard',
    ],
  },
  {
    id: 'voyager1',
    name: 'Voyager 1',
    status: 'active',
    target: 'Interstellar Space',
    launched: 'September 5, 1977',
    agency: 'NASA',
    progress: 100,
    description: 'The most distant human-made object. Now in interstellar space, 24 billion km from Earth.',
    highlights: [
      '24+ billion km from Earth',
      'Still sending data back',
      'First interstellar spacecraft',
      'Golden Record aboard',
    ],
  },
  {
    id: 'dragonfly',
    name: 'Dragonfly',
    status: 'planned',
    target: 'Titan (Saturn Moon)',
    launched: '2028 (planned)',
    agency: 'NASA',
    progress: 35,
    description: 'A nuclear-powered rotorcraft that will fly across Saturn\'s moon Titan to study its chemistry.',
    highlights: [
      'Will fly in Titan\'s thick atmosphere',
      'Study prebiotic chemistry',
      'Visit dozens of sites',
      'Arrives at Titan ~2034',
    ],
  },
];
