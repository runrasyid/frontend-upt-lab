export const divisions = [
  'AI Computing',
  'Robotics',
  'IoT Systems',
  'Photonics',
  'Cyber Lab',
  'Digital Fabrication',
  'Embedded Systems',
  'Data Science',
] as const;

export interface Pillar {
  index: string;
  title: string;
  lead: string;
  body: string;
  points: string[];
  tone: 'light' | 'dark';
}

export const pillars: Pillar[] = [
  {
    index: '01',
    title: 'Precision',
    lead: 'Calibrated research-grade instrumentation.',
    body: 'Every bench, sensor and compute node is traceably calibrated, logged and maintained against published tolerances.',
    points: ['ISO-aligned calibration cycles', 'Instrument health telemetry'],
    tone: 'light',
  },
  {
    index: '02',
    title: 'Research-Driven',
    lead: 'Built for academic breakthroughs & industry prototyping.',
    body: 'Infrastructure is planned around active research agendas, so theses, grants and industry pilots share one reliable foundation.',
    points: ['Grant-ready documentation', 'Industry prototyping tracks'],
    tone: 'dark',
  },
  {
    index: '03',
    title: 'Open Access',
    lead: 'Seamless booking and collaborative lab workflows.',
    body: 'Reserve equipment, request compute hours and invite collaborators from one transparent scheduling workflow.',
    points: ['Online slot booking', 'Shared project workspaces'],
    tone: 'light',
  },
];

export interface Facility {
  index: string;
  title: string;
  short: string;
  status: string;
  capacity: string;
  description: string;
  specs: { label: string; value: string }[];
  visual: 'compute' | 'iot' | 'network' | 'fabrication';
}

export const facilities: Facility[] = [
  {
    index: '01',
    title: 'High-Performance Computing & AI Lab',
    short: 'HPC / AI',
    status: 'Online',
    capacity: '48 seats',
    description:
      'GPU clusters and managed research environments for model training, simulation and large-scale data processing.',
    specs: [
      { label: 'Compute', value: '32x NVIDIA H100 GPU' },
      { label: 'Storage', value: '1.2 PB parallel FS' },
      { label: 'Fabric', value: '400 Gb/s InfiniBand' },
    ],
    visual: 'compute',
  },
  {
    index: '02',
    title: 'Embedded Systems & IoT Prototyping Lab',
    short: 'IoT',
    status: 'Online',
    capacity: '36 benches',
    description:
      'From breadboard to field pilot: microcontroller benches, RF test gear and sensor fleets for connected device research.',
    specs: [
      { label: 'Benches', value: '36 ESD-safe stations' },
      { label: 'RF', value: 'LoRa / NB-IoT / BLE test' },
      { label: 'Tools', value: 'Logic & spectrum analyzers' },
    ],
    visual: 'iot',
  },
  {
    index: '03',
    title: 'Cybersecurity & Network Simulation Arena',
    short: 'Cyber',
    status: 'Restricted',
    capacity: '24 seats',
    description:
      'An isolated cyber range for red-blue exercises, protocol fuzzing and enterprise-scale network emulation.',
    specs: [
      { label: 'Range', value: 'Air-gapped cyber range' },
      { label: 'Emulation', value: '2,000+ virtual nodes' },
      { label: 'SOC', value: 'Live SIEM dashboards' },
    ],
    visual: 'network',
  },
  {
    index: '04',
    title: 'Digital Fabrication & Instrumentation Lab',
    short: 'Fab',
    status: 'Online',
    capacity: '18 stations',
    description:
      'Precision fabrication and metrology for enclosures, fixtures and research instruments built in-house.',
    specs: [
      { label: 'Additive', value: 'SLA / FDM / SLS printers' },
      { label: 'Subtractive', value: '5-axis CNC, fiber laser' },
      { label: 'Metrology', value: 'CMM, 3D scanning' },
    ],
    visual: 'fabrication',
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  body: string;
  meta: string;
}

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'Consultation & Proposal',
    body: 'We scope your research question, map the required instruments and agree on a timeline, budget and data plan.',
    meta: 'Week 0 - 1',
  },
  {
    index: '02',
    title: 'Setup & Calibration',
    body: 'Our engineers configure environments, calibrate equipment and validate baselines before your first run.',
    meta: 'Week 1 - 2',
  },
  {
    index: '03',
    title: 'Execution & Validation',
    body: 'Experiments run with continuous monitoring, versioned data capture and an independent validation report.',
    meta: 'Ongoing',
  },
];

export interface Metric {
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  note: string;
}

export const metrics: Metric[] = [
  { value: 200, decimals: 0, suffix: '+', label: 'Active Research Projects', note: 'Across 9 faculties' },
  { value: 99.4, decimals: 1, suffix: '%', label: 'Lab System Uptime', note: 'Rolling 12 months' },
  { value: 12, decimals: 0, suffix: '', label: 'Specialized Laboratories', note: 'Under one roof' },
  { value: 4500, decimals: 0, suffix: '+', label: 'Students & Researchers', note: 'Served every year' },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  research: string[];
  email: string;
  tilt: number;
  drop: number;
  palette: {
    bg: string;
    skin: string;
    hair: string;
    top: string;
    accent: string;
  };
  avatar: 'adrian' | 'clara' | 'rafi' | 'nadia';
}

export const team: TeamMember[] = [
  {
    id: '01',
    name: 'Dr. Adrian Kusuma',
    role: 'Head of Laboratory',
    location: 'Building A, Level 3',
    bio: 'Leads the lab strategy and research partnerships, bridging academic programs with national industry pilots.',
    research: ['Research Infrastructure', 'Industry Partnerships'],
    email: 'adrian.kusuma@uptlab.ac.id',
    tilt: -2.5,
    drop: 34,
    palette: { bg: '#D9D6EE', skin: '#D9A77F', hair: '#1E1E24', top: '#33353C', accent: '#5B598A' },
    avatar: 'adrian',
  },
  {
    id: '02',
    name: 'Clara Wijaya',
    role: 'AI & HPC Lead',
    location: 'HPC Wing, Level 2',
    bio: 'Runs the GPU cluster roadmap and helps research teams scale models from notebook to multi-node training.',
    research: ['Distributed Training', 'Scientific ML'],
    email: 'clara.wijaya@uptlab.ac.id',
    tilt: 1.8,
    drop: 78,
    palette: { bg: '#F3D9C8', skin: '#E7B892', hair: '#2A211E', top: '#C9CCD3', accent: '#B0715A' },
    avatar: 'clara',
  },
  {
    id: '03',
    name: 'Rafi Pratama',
    role: 'IoT & Hardware Architect',
    location: 'Prototyping Lab, Level 1',
    bio: 'Designs sensor platforms and embedded stacks, turning field requirements into robust connected hardware.',
    research: ['Edge Sensing', 'Low-Power Networks'],
    email: 'rafi.pratama@uptlab.ac.id',
    tilt: -1.2,
    drop: 46,
    palette: { bg: '#CFE6DC', skin: '#C58F68', hair: '#18171B', top: '#6F7D63', accent: '#4E7266' },
    avatar: 'rafi',
  },
  {
    id: '04',
    name: 'Nadia Putri',
    role: 'Lab Operations & QA',
    location: 'Operations Desk, Level 1',
    bio: 'Keeps every instrument calibrated and every booking on time, owning safety, quality and audit readiness.',
    research: ['Quality Systems', 'Lab Safety'],
    email: 'nadia.putri@uptlab.ac.id',
    tilt: 2.4,
    drop: 64,
    palette: { bg: '#CFE0F0', skin: '#DDAE88', hair: '#5E6F8F', top: '#2B3550', accent: '#4F6A93' },
    avatar: 'nadia',
  },
];

export const navLinks = [
  { label: 'Labs', href: '#labs' },
  { label: 'Process', href: '#process' },
  { label: 'Impact', href: '#impact' },
  { label: 'Team', href: '#team' },
] as const;
