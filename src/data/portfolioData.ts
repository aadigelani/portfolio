export interface NavItem {
  href: string;
  label: string;
}

export interface SkillItem {
  name: string;
  pct: number;
}

export interface SkillModule {
  title: string;
  items: SkillItem[];
}

export interface ClubModule {
  id: string;
  addr: string;
  name: string;
  role: string;
  desc: string;
  strength: number;
  wavePoints: string;
}

export interface ProjectItem {
  ref: string;
  titleLines: string[];
  tags: string[];
  leftPins: string[];
  rightPins: string[];
  barTitle: string;
  desc: string;
  stack: string[];
  githubUrl: string;
  demoUrl: string;
}

export interface FirmwareSlot {
  slot: string;
  version: string;
  name: string;
  issuer: string;
  tags: string[];
}

export interface ResearchPaper {
  id: string;
  year: string;
  title: string;
  abstract: string;
  pdfUrl: string;
  doiUrl: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '#pcb-lab', label: '3D PCB' },
  { href: '#hero', label: 'ABOUT' },
  { href: '#skills', label: 'SKILLS' },
  { href: '#logic', label: 'LOGIC' },
  { href: '#projects', label: 'PROJECTS' },
  { href: '#research', label: 'RESEARCH' },
  { href: '#contact', label: 'CONTACT' },
  { href: '#comms', label: 'CLUBS' },
  { href: '#firmware', label: 'CERTS' },
];

export const SKILL_MODULES: SkillModule[] = [
  {
    title: 'Hardware Design',
    items: [
      { name: 'PCB Design (KiCad)', pct: 88 },
      { name: '3D - Design (CAD)', pct: 82 },
      { name: 'UPDI programming', pct: 75 },
      { name: 'FPGA (Verilog/VHDL)', pct: 70 },
    ],
  },
  {
    title: 'Embedded Systems',
    items: [
      { name: 'Arduino / ESP32', pct: 85 },
      { name: 'ARM Cortex-M (STM32) (Learning)', pct: 70 },
      { name: 'Raspberry Pi / Linux (Learning)', pct: 60 },
      { name: 'RTOS / FreeRTOS (Learning)', pct: 68 },
    ],
  },
  {
    title: 'Software & DSP',
    items: [
      { name: 'Python', pct: 85 },
      { name: 'JAVA', pct: 78 },
      { name: 'C / C++ Embedded (Learning)', pct: 65 },
      { name: 'Frontend development', pct: 60 },
    ],
  },
];

export const CLUB_MODULES: ClubModule[] = [
  {
    id: 'pnm-0',
    addr: 'MOD_01',
    name: 'Chhattisgarh Association',
    role: 'Club Manager',
    desc: "Managed club's activities, and made club go on new heights.",
    strength: 4,
    wavePoints: '0,12 10,12 13,4 17,20 20,12 30,12 33,4 37,20 40,12 50,12 53,4 57,20 60,12 80,12',
  },
  {
    id: 'pnm-1',
    addr: 'MOD_02',
    name: 'IEI Student Chapter',
    role: 'Treasurer',
    desc: 'Building a strong financial ground for the club.',
    strength: 5,
    wavePoints: '0,12 8,12 10,2 14,22 17,12 25,12 27,2 31,22 34,12 42,12 44,2 48,22 51,12 80,12',
  },
  {
    id: 'pnm-2',
    addr: 'MOD_03',
    name: 'Space Exploration and Development Society',
    role: 'Core Member - Hardware Wing',
    desc: 'Working under Hardware Wing of the SEDS.',
    strength: 5,
    wavePoints: '0,12 12,12 15,6 19,18 22,12 34,12 37,6 41,18 44,12 56,12 59,6 63,18 66,12 80,12',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    ref: 'IC — 001',
    titleLines: ['DermaVisage', 'Patch'],
    tags: ['KiCAD', 'UPDI', 'NFC'],
    leftPins: ['VCC', 'GND', 'CLK', 'RST'],
    rightPins: ['OUT', 'EN', 'INT', 'PWR'],
    barTitle: 'IC_001 // DermaVisage',
    desc: 'Built an NFC-powered, single-use dermal analysis patch featuring a custom 30mm circular PCB, ATTiny MCU, on-skin sensor electrodes, and smartphone-triggered data readout via web interface.',
    stack: ['KiCAD', 'UPDI (ATTiny202)', 'NFC(STV25)'],
    githubUrl: 'https://github.com/aadigelani/dermasense',
    demoUrl: '#',
  },
  {
    ref: 'IC — 002',
    titleLines: ['CrackCellA', 'Device'],
    tags: ['ESP32', 'KiCAD', 'AutoFusion'],
    leftPins: ['VCC', 'GND', 'SDA', 'SCL'],
    rightPins: ['TX', 'RX', 'ADC', 'PWM'],
    barTitle: 'IC_002 // CrackCellA',
    desc: 'Developed an ESP32-based battery analyzer implementing high-side Kelvin current sensing and MOSFET-controlled load profiling.',
    stack: ['ESP32', 'Power Management', 'KiCAD', 'AutoFusion'],
    githubUrl: '#',
    demoUrl: '#',
  },
  {
    ref: 'IC — 003',
    titleLines: ['MINT', 'Monitoring Irregularities in Navigation Terrain'],
    tags: ['Frontend', 'Integration', 'Leadership'],
    leftPins: ['VCC', 'GND', 'CLK', 'RST'],
    rightPins: ['OUT', 'EN', 'INT', 'PWR'],
    barTitle: 'IC_003 // MINT',
    desc: 'Led and engineered MINT, a real-time kinetic tracking system—building the Frontend on HTML, JS, CSS and integrating hardware, frontend, and cloud into a cohesive product.',
    stack: ['Firebase', 'Python', 'Frontend', 'Team Leader'],
    githubUrl: 'https://github.com/aadigelani/kineticroadhealth',
    demoUrl: 'https://youtube.com/shorts/Yp9ctYSXIss?si=oOgECw_GbyLYfXlP',
  },
];

export const FIRMWARE_SLOTS: FirmwareSlot[] = [
  {
    slot: '01',
    version: 'v3.11',
    name: 'Python Fundamentals',
    issuer: 'Cisco / PCEP',
    tags: ['Python', 'OOP', 'DSA'],
  },
  {
    slot: '02',
    version: 'v9.4',
    name: 'MATLAB Onramp',
    issuer: 'MathWorks',
    tags: ['MATLAB', 'Signal Processing', 'Simulation'],
  },
  {
    slot: '03',
    version: 'v1.0',
    name: 'Networking Essentials',
    issuer: 'Cisco / NDG',
    tags: ['TCP/IP', 'Protocols', 'IoT Networking'],
  },
  {
    slot: '04',
    version: 'v2.3',
    name: 'PCB Design — KiCad',
    issuer: 'KiCad Foundation',
    tags: ['Schematic', 'Layout', 'DRC'],
  },
];

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'PAPER_01',
    year: 'currently working',
    title:
      'Impact of Parasitic Inductance Distribution (Not Magnitude) on Switching Transient and EMI in 3-Phased SiC Inverter Modules',
    abstract:
      'Developing a distribution-aware parasitic inductance model to analyze switching transients and EMI in 3-phase SiC inverter modules.',
    pdfUrl: '#',
    doiUrl: '#',
  },
];
