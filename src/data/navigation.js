/**
 * Navigation links and 3D object -> section mappings.
 */
export const NAV_LINKS = [
  { id: 'hero', label: 'Home', href: '/#hero' },
  { id: 'about', label: 'About', href: '/#about' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
]

export const SECTION_IDS = NAV_LINKS.map((item) => item.id)

export const SCENE_HOTSPOTS = [
  {
    id: 'computer',
    label: 'About',
    description: 'View About section',
    targetSection: 'about',
    accent: '#22d3ee',
    cameraOffset: [-0.9, 0.35, 5.4],
  },
  {
    id: 'laptop',
    label: 'Projects',
    description: 'Explore Projects section',
    targetSection: 'projects',
    accent: '#3b82f6',
    cameraOffset: [0.4, 0.2, 5.1],
  },
  {
    id: 'books',
    label: 'Experience',
    description: 'Jump to Education & Experience',
    targetSection: 'experience',
    accent: '#a855f7',
    cameraOffset: [1.15, 0.3, 5.5],
  },
  {
    id: 'envelope',
    label: 'Contact',
    description: 'Go to Contact section',
    targetSection: 'contact',
    accent: '#38bdf8',
    cameraOffset: [0.85, -0.15, 5.2],
  },
]
