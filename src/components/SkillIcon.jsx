import {
  Atom,
  Braces,
  Briefcase,
  Code2,
  Database,
  FileCode2,
  GitBranch,
  GraduationCap,
  LayoutGrid,
  Palette,
  Server,
  Shield,
  Sparkles,
  Terminal,
  User,
  Wind,
  Workflow,
} from 'lucide-react'
import { GithubIcon } from './BrandIcons'

const ICON_MAP = {
  atom: Atom,
  braces: Braces,
  briefcase: Briefcase,
  code: Code2,
  database: Database,
  fileCode: FileCode2,
  gitBranch: GitBranch,
  github: GithubIcon,
  graduationCap: GraduationCap,
  layoutGrid: LayoutGrid,
  palette: Palette,
  server: Server,
  shield: Shield,
  sparkles: Sparkles,
  terminal: Terminal,
  user: User,
  wind: Wind,
  workflow: Workflow,
}

/**
 * Renders a Lucide icon by string key so data files stay framework-agnostic.
 */
export function SkillIcon({ name, className = 'h-5 w-5', style }) {
  const Icon = ICON_MAP[name] || Code2
  return <Icon className={className} style={style} aria-hidden="true" />
}
