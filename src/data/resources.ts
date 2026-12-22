export interface Resource {
  name: string;
  type: 'Book' | 'Course' | 'Tool' | 'Video';
  description?: string;
  links?: (
    | { type: 'mainpage' | 'pdf'; url: string }
    | { type: 'book' | 'simulator'; label: string; url: string }
  )[];
}

export const resources: Resource[] = [
  {
    name: 'Nand2Tetris',
    type: 'Course',
    links: [
      { type: 'mainpage', url: 'https://www.nand2tetris.org/' },
      { type: 'simulator', label: 'Hardware Simulator', url: 'https://nand2tetris.github.io/web-ide/chip/' },
    ],
  },
  {
    name: 'Computer Organization and Design: The Hardware/Software Interface',
    type: 'Book',
    description: 'David A. Patterson and John L. Hennessy, 5th edition (2014)',
    links: [
      { type: 'pdf', url: 'https://moodle2.units.it/pluginfile.php/807740/mod_resource/content/1/Patterson_Hennessy_Computer_Organization_and_Design_edV_2014_compressed.pdf' },
    ],
  },
  {
    name: 'CPUlator',
    type: 'Tool',
    links: [
      { type: 'mainpage', url: 'https://cpulator.01xz.net/' },
      { type: 'simulator', label: 'MIPSr5 SPIM', url: 'https://cpulator.01xz.net/?sys=mipsr5-spim' },
    ],
  },
  {
    name: 'Compiler Explorer',
    type: 'Tool',
    description: 'Compare source code with the assembly different compilers generate.',
    links: [{ type: 'simulator', label: '', url: 'https://godbolt.org' }],
  },
  {
    name: 'Operating Systems: Three Easy Pieces',
    type: 'Book',
    description: 'Remzi and Andrea Arpaci-Dusseau',
    links: [{ type: 'mainpage', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' }],
  },
  {
    name: 'Linux From Scratch',
    type: 'Book',
    description: 'Gerard Beekmans, et al.',
    links: [
      { type: 'mainpage', url: 'https://www.linuxfromscratch.org/lfs/' },
      { type: 'book', label: 'systemd edition', url: 'https://www.linuxfromscratch.org/lfs/view/stable-systemd/' },
    ],
  },
];
