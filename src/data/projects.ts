import { localPath } from './content';
import { site } from './site';

export type ProjectLinkType = 'repository' | 'organization' | 'website' | 'web-app' | 'demo-video' | 'instagram' | 'x';

export interface Project {
  name: string;
  participation: 'solo' | 'team';
  description?: string;
  links: { type: ProjectLinkType; url: string }[];
  selected?: boolean;
}

// Link types choose the label and icon; selected projects appear on the homepage.
export const projects: Project[] = [
  {
    name: 'RaTeQ Web',
    participation: 'solo',
    description: 'A web editor & SVG/PNG exporter for LaTeX math fragments with local rendering.',
    links: [
      { type: 'web-app', url: localPath('rateq/') },
      { type: 'repository', url: 'https://github.com/suzuha-takaki/RaTeQ-web' },
    ],
    selected: true,
  },
  {
    name: 'RaTeQ',
    participation: 'solo',
    description: 'A terminal editor & SVG/PNG exporter for LaTeX math fragments on macOS and Linux.',
    links: [
      { type: 'repository', url: 'https://github.com/suzuha-takaki/RaTeQ' },
    ],
    selected: true,
  },
  {
    name: 'nu-shinkan',
    participation: 'team',
    description: 'A website for students in Nagoya University to find student clubs and welcome events.',
    links: [
      { type: 'website', url: 'https://nu-shinkan.net/' },
      { type: 'organization', url: 'https://github.com/nu-shinkan-project' },
      { type: 'instagram', url: 'https://www.instagram.com/nushinkan/' },
      { type: 'x', url: 'https://x.com/nushinkannet' },
    ],
  },
  {
    name: 'Personal website',
    participation: 'solo',
    description: 'A personal website for projects and blog posts.',
    links: [
      { type: 'website', url: 'https://suzuha-takaki.github.io/' },
      { type: 'repository', url: site.sourceUrl },
    ],
  },
  {
    name: 'hopfield_exe',
    participation: 'solo',
    description: 'An implementation of the classic Hopfield network with simulation tools.',
    links: [
      { type: 'repository', url: 'https://github.com/suzuha-takaki/hopfield_exe' },
    ],
  },
  {
    name: 'CyclerHub',
    participation: 'team',
    description: 'A cycling route planner that considers bicycle type and road conditions.',
    links: [
      { type: 'demo-video', url: 'https://www.youtube.com/watch?v=X4GLAS3fw6A' },
      { type: 'repository', url: 'https://github.com/jphacks/ng_2601' },
    ],
    selected: true,
  },
  {
    name: 'neochi',
    participation: 'team',
    description: 'An app that uses a webcam to sound an alarm when you fall asleep.',
    links: [
      { type: 'repository', url: 'https://github.com/Depuro/neochi' },
    ],
  },
];
