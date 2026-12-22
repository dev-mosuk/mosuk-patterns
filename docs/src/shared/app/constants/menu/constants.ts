import type { MenuConstantSection } from '@/shared/app/constants/menu/constants.interface';
import {
  Accessibility,
  Boxes,
  FileCode2,
  Layers,
  LayoutTemplate,
  Network,
  Plug,
  Rocket,
  Search,
  Server,
  Workflow,
} from 'lucide-react';

export const MenuConstants: MenuConstantSection[] = [
  {
    label: 'Getting started',
    items: [
      {
        label: 'Введение',
        href: '/',
        icon: Rocket,
      },
      {
        label: 'MCP Next.js',
        href: '/overview/mcp-next',
        icon: Plug,
      },
      {
        label: 'MCP Nest.js',
        href: '/overview/mcp-nest',
        icon: Server,
      },
    ],
  },
  {
    label: 'Next.js',
    items: [
      { label: 'Overview', href: '/next.js/overview', icon: LayoutTemplate },
      { label: 'Workflow', href: '/next.js/workflow', icon: Workflow },
      { label: 'Architecture', href: '/next.js/architecture', icon: Layers },
      { label: 'Pages', href: '/next.js/pages', icon: FileCode2 },
      { label: 'Shared', href: '/next.js/shared', icon: Boxes },
      { label: 'API client', href: '/next.js/api-client', icon: Network },
      { label: 'Design', href: '/next.js/design', icon: LayoutTemplate },
      { label: 'Components', href: '/next.js/components', icon: Boxes },
      { label: 'Providers', href: '/next.js/providers', icon: Plug },
      { label: 'Hooks', href: '/next.js/hooks', icon: Workflow },
      { label: 'Common', href: '/next.js/common', icon: Layers },
      { label: 'Styling', href: '/next.js/styling', icon: FileCode2 },
      {
        label: 'Accessibility',
        href: '/next.js/accessibility',
        icon: Accessibility,
      },
      { label: 'SEO', href: '/next.js/seo', icon: Search },
      { label: 'UI', href: '/next.js/ui', icon: LayoutTemplate },
      { label: 'Screen', href: '/next.js/screen', icon: LayoutTemplate },
    ],
  },
  {
    label: 'Nest.js',
    items: [
      { label: 'Overview', href: '/nest.js/overview', icon: Server },
      { label: 'Workflow', href: '/nest.js/workflow', icon: Workflow },
      { label: 'Architecture', href: '/nest.js/architecture', icon: Layers },
      { label: 'HTTP', href: '/nest.js/http', icon: Network },
      { label: 'Domain', href: '/nest.js/domain', icon: Boxes },
      { label: 'Controllers', href: '/nest.js/controllers', icon: FileCode2 },
      { label: 'Providers', href: '/nest.js/providers', icon: Plug },
      { label: 'Services', href: '/nest.js/services', icon: Server },
      { label: 'DTOs', href: '/nest.js/dtos', icon: FileCode2 },
      { label: 'Entities', href: '/nest.js/entities', icon: Boxes },
      { label: 'Utilities', href: '/nest.js/utilities', icon: Workflow },
      { label: 'Constants', href: '/nest.js/constants', icon: Layers },
      { label: 'Common', href: '/nest.js/common', icon: Layers },
      { label: 'Shared', href: '/nest.js/shared', icon: Boxes },
    ],
  },
];
