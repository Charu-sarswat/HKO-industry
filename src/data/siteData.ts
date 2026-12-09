export const COMPANY_INFO = {
  addressShort: 'Plot 153-154, Sector 3, HSIIDC IMT Bawal, Rewari, Haryana',
  addressFull: 'Plot No. 153-154, Sector 3, HSIIDC IMT Bawal, Rewari, Haryana 123501',
  addressFooter: 'IMT Bawal, Rewari, Haryana 123501',
  gstin: '06AAHCH4071N1ZA',
  phone: '+91 98128 12122',
  whatsappUrl: 'https://wa.me/919812812122',
  email: 'hko154pkumar@gmail.com',
};

export const IMAGES = {
  logo: '/images/hko-logo.png',
  logoFooter: '/images/hko-logo-footer.png',
  heroShopFloor: '/images/hero-shop-floor.webp',
  heroFloatContainers: '/images/hero-float-containers.webp',
  aboutOperator: '/images/about-operator.webp',
  statsBandBg: '/images/stats-band-bg.webp',
};

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#quality', label: 'Quality' },
  { href: '#infrastructure', label: 'Infrastructure' },
  { href: '#contact', label: 'Contact' },
];

export const CLIENTS = [
  { name: 'EXIDE', parts: '32 parts' },
  { name: 'BELRISE', parts: '6 parts' },
  { name: 'VARROC', parts: '4 parts' },
];

export const BAND_STATS = [
  { value: '28', unit: '', label: 'Injection moulding machines' },
  { value: '360', unit: 'T', label: 'Largest press tonnage' },
  { value: '1,200', unit: 'm²', label: 'Covered area on 2,000 m² land' },
  { value: '103', unit: '', label: 'Skilled professionals' },
  { value: '1500', unit: 'TR', label: 'Cooling tower capacity' },
];

export const PRODUCTS = [
  {
    code: '01 · CONTAINERS',
    title: 'Battery Containers and Cases',
    description: 'Multi-cell containers for two-wheeler and automotive batteries, with printed branding.',
    image: '/images/product-containers.webp',
    delayClass: '',
  },
  {
    code: '02 · LIDS',
    title: 'Battery Lids and Covers',
    description: 'Precision lids with terminal and vent features in red, blue and black.',
    image: '/images/product-lids.webp',
    delayClass: 'd1',
  },
  {
    code: '03 · VENTING',
    title: 'Vent Plugs and Caps',
    description: 'Gang vent plugs and caps moulded to tight tolerances for a reliable seal.',
    image: '/images/product-vent-plugs.webp',
    delayClass: 'd2',
  },
  {
    code: '04 · INTERNALS',
    title: 'Separators and Internal Parts',
    description: 'Battery separators and internal plastic components for assembly lines.',
    image: '/images/product-separators.webp',
    delayClass: '',
  },
  {
    code: '05 · ASSEMBLIES',
    title: 'Handle Assemblies',
    description: 'Handles and sub-assemblies, finished with punching and ultrasonic welding.',
    image: '/images/product-handles.webp',
    delayClass: 'd1',
  },
  {
    code: '06 · CUSTOM',
    title: 'Custom Battery Housings',
    description: 'New housings and components built around your drawings and volumes.',
    image: '/images/product-custom-housings.webp',
    delayClass: 'd2',
  },
];

export const MACHINE_CAPACITY = [
  { tonnage: '360T', make: 'PASL', qty: 1, barWidth: 100 },
  { tonnage: '300T', make: 'Haitian', qty: 1, barWidth: 83 },
  { tonnage: '250T', make: 'Electronica, Milacron', qty: 2, barWidth: 69 },
  { tonnage: '220T', make: 'Electronica', qty: 1, barWidth: 61 },
  { tonnage: '200T', make: 'Haitian', qty: 4, barWidth: 56 },
  { tonnage: '160T', make: 'PASL, Haitian', qty: 3, barWidth: 44 },
  { tonnage: '150T', make: 'Milacron', qty: 2, barWidth: 42 },
  { tonnage: '120T', make: 'Zafer', qty: 2, barWidth: 33 },
  { tonnage: '110T', make: 'Milacron, Electronica', qty: 5, barWidth: 31 },
  { tonnage: '90T', make: 'Electronica, Gieon, Haitian', qty: 7, barWidth: 25 },
  { tonnage: '80T', make: 'JSW', qty: 1, barWidth: 22 },
];

export const OPERATIONS = [
  {
    title: 'Screen Printing',
    subtitle: 'Branding on containers',
    image: '/images/cap-screen-printing.webp',
    delayClass: '',
  },
  {
    title: 'HTL Printing',
    subtitle: '3 machines',
    image: '/images/cap-htl-printing.webp',
    delayClass: 'd1',
  },
  {
    title: 'Filter Assembly',
    subtitle: 'Sub-assembly line',
    image: '/images/cap-filter-assembly.webp',
    delayClass: '',
  },
  {
    title: 'Sticker Pasting',
    subtitle: 'Labelling and finishing',
    image: '/images/cap-sticker-pasting.webp',
    delayClass: 'd1',
  },
];

export const CAPABILITY_CHIPS = [
  'Punching',
  'Ultrasonic Welding',
  'Mould Maintenance (PM)',
  'Raw Material Feeding',
  '3-Ton Cranes',
  'Automated Part Handling',
];

export const PROCESS_STEPS = [
  { title: 'Material Receiving', description: 'Raw material arrives at the plant', qcGate: false, delayClass: '' },
  { title: 'Receipt Inspection', description: 'Not OK material returns to supplier', qcGate: true, delayClass: 'd1' },
  { title: 'Storage', description: 'Controlled raw material store', qcGate: false, delayClass: 'd2' },
  { title: 'Masterbatch Mixing', description: 'Colour and material preparation', qcGate: false, delayClass: 'd3' },
  { title: 'Moulding and Inspection', description: 'Moulding, finishing, in-process checks', qcGate: true, delayClass: '' },
  { title: 'Punching and Fitment', description: 'Rubber valve and filter insert fitting', qcGate: false, delayClass: 'd1' },
  { title: 'Printing and Welding', description: 'Printing, HTL, sticker, ultrasonic welding', qcGate: false, delayClass: 'd2' },
  { title: 'Packing and Storage', description: 'Finished goods packed and stored', qcGate: false, delayClass: 'd3' },
  { title: 'Final Inspection', description: 'Pre-dispatch inspection (PDI)', qcGate: true, delayClass: '' },
  { title: 'Dispatch', description: 'On-time delivery to the customer', qcGate: false, delayClass: 'd1' },
];

export const CERTIFICATIONS = [
  {
    sealTop: 'IATF',
    sealBottom: '16949',
    title: 'IATF 16949:2016',
    subtitle: 'Automotive QMS · Valid to 17 Sep 2029',
    certNo: '2026-0184',
  },
  {
    sealTop: 'ISO',
    sealBottom: '9001',
    title: 'ISO 9001:2015',
    subtitle: 'Quality management · Valid to 17 Sep 2029',
    certNo: '0257212',
  },
];

export const QUALITY_EQUIPMENT = [
  { title: 'Vernier Caliper', image: '/images/eq-vernier-caliper.webp' },
  { title: 'Radius and Feeler Gauges', image: '/images/eq-radius-gauges.webp' },
  { title: 'Water Temperature Gun', image: '/images/eq-water-temp-gun.webp' },
  { title: 'Stage-wise Inspection', image: '/images/eq-stage-inspection.webp' },
];

export const QUALITY_POINTS = [
  'A dedicated quality team of 10, with in-process and PDI inspectors',
  'Energy-efficient servo machines for precise, repeatable cycles',
  'Controlled moulding environment, with planned mould maintenance',
];

export const INFRASTRUCTURE_CARDS = [
  { icon: '#i-bolt', title: '250 + 160 KVA', subtitle: 'Diesel generators for power backup', delayClass: '' },
  { icon: '#i-gauge', title: '500 KVA', subtitle: 'Dedicated power transformer', delayClass: 'd1' },
  { icon: '#i-wind', title: '2 × 250 CFM', subtitle: 'Air compressors', delayClass: 'd2' },
  { icon: '#i-snow', title: '1500 TR', subtitle: 'Cooling tower system', delayClass: 'd3' },
  { icon: '#i-wind', title: '5 × 1100 CFM', subtitle: 'Fresh air ventilation', delayClass: '' },
  { icon: '#i-crane', title: '3 Ton', subtitle: 'Overhead cranes for mould handling', delayClass: 'd1' },
  { icon: '#i-fork', title: '1.5 Ton', subtitle: 'Stacker plus 3 hydraulic hand lifts', delayClass: 'd2' },
  { icon: '#i-area', title: '2,000 m²', subtitle: 'Land, with 1,200 m² covered', delayClass: 'd3' },
];

export const GALLERY_ITEMS = [
  { image: '/images/gal-moulding-machine.webp', label: 'Injection moulding machine' },
  { image: '/images/gal-overhead-crane.webp', label: '3-ton overhead crane' },
  { image: '/images/gal-mould-storage.webp', label: 'Mould storage' },
  { image: '/images/gal-mould-maintenance.webp', label: 'Mould maintenance table' },
  { image: '/images/gal-plant-bawal.webp', label: 'Plant, IMT Bawal' },
];

export const TEAM_BARS = [
  { department: 'Manufacturing', width: '100%', count: 64 },
  { department: 'Technical', width: '34%', count: 22 },
  { department: 'Quality Control', width: '16%', count: 10 },
  { department: 'Admin and Personnel', width: '5%', count: 3 },
  { department: 'Store and Delivery', width: '3%', count: 2 },
  { department: 'Sales and Management', width: '3%', count: 2 },
];

export const ORG_LEVELS = [
  ['Managing Director'],
  ['Director'],
  ['Manager'],
  ['PPC Head', 'Quality Head', 'Accounts', 'Sales and Purchase', 'Store and Dispatch', 'Maintenance'],
  ['Shift Supervisors', 'In-process Inspectors', 'Store Keeper', 'PDI Inspector', 'Operators'],
];

export const QUOTE_OPTIONS = [
  'Battery containers or cases',
  'Lids and covers',
  'Vent plugs and caps',
  'Internal components',
  'Sub-assembly',
  'Other moulded part',
];
