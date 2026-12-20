/**
 * Skills data structured so each skill can be rendered both in 2D glass cards
 * and later mapped to floating 3D objects in src/three/FloatingIcons.jsx.
 *
 * No fake percentage bars — skills are grouped honestly by category.
 */
export const SKILL_CATEGORIES = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
]

export const SKILLS_DATA = [
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    icon: 'fileCode',
    accent: '#f97316',
    tagline: 'Semantic markup & accessible structure',
    float3D: { enabled: false, shape: 'box', label: 'HTML' },
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    icon: 'palette',
    accent: '#38bdf8',
    tagline: 'Flexbox, Grid, animations & responsive UI',
    float3D: { enabled: false, shape: 'box', label: 'CSS' },
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    icon: 'braces',
    accent: '#facc15',
    tagline: 'Modern ES6+, async flows & DOM interactivity',
    float3D: { enabled: false, shape: 'octahedron', label: 'JS' },
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    icon: 'atom',
    accent: '#22d3ee',
    tagline: 'Component architecture, hooks & routing',
    float3D: { enabled: true, shape: 'torus', label: 'React' },
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    icon: 'shield',
    accent: '#f43f5e',
    tagline: 'Structured SPA modules & TypeScript templates',
    float3D: { enabled: false, shape: 'icosahedron', label: 'Angular' },
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'frontend',
    icon: 'layoutGrid',
    accent: '#a855f7',
    tagline: 'Rapid responsive grids & UI components',
    float3D: { enabled: false, shape: 'box', label: 'BS' },
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    icon: 'wind',
    accent: '#06b6d4',
    tagline: 'Utility-first styling & custom design tokens',
    float3D: { enabled: true, shape: 'octahedron', label: 'Tailwind' },
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    icon: 'server',
    accent: '#4ade80',
    tagline: 'Event-driven JavaScript runtime for APIs',
    float3D: { enabled: true, shape: 'dodecahedron', label: 'Node' },
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'backend',
    icon: 'workflow',
    accent: '#94a3b8',
    tagline: 'RESTful routing, middleware & server logic',
    float3D: { enabled: false, shape: 'box', label: 'Express' },
  },

  // Database
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'database',
    icon: 'database',
    accent: '#10b981',
    tagline: 'Flexible document storage & schema modeling',
    float3D: { enabled: true, shape: 'cylinder', label: 'MongoDB' },
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    icon: 'gitBranch',
    accent: '#fb923c',
    tagline: 'Version control, branching & clean commits',
    float3D: { enabled: true, shape: 'tetrahedron', label: 'Git' },
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    icon: 'github',
    accent: '#cbd5e1',
    tagline: 'Remote repositories, collaboration & deployment',
    float3D: { enabled: false, shape: 'octahedron', label: 'GitHub' },
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'tools',
    icon: 'terminal',
    accent: '#3b82f6',
    tagline: 'Primary editor, debugging & extensions workflow',
    float3D: { enabled: false, shape: 'box', label: 'VS Code' },
  },
]
