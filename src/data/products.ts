export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  priceUsd: number;
  leadTime: string;
  specs: string[];
  inStock: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ind-01',
    sku: 'IC-CAB-101',
    name: 'High-Density Purple Coax & Patch Cable Harness',
    category: 'Electrical & Cabling',
    description:
      'Pre-terminated purple multi-channel coaxial and control cable harness routed for high-density equipment racks and industrial telemetry bays.',
    imageUrl: '/products/industrial-item-01.jpeg',
    priceUsd: 10000,
    leadTime: 'Ships in 5–7 business days',
    specs: ['Multi-channel 75-ohm coax', 'Pre-terminated & factory tested', 'Rack-ready strain relief'],
    inStock: true,
  },
  {
    id: 'ind-02',
    sku: 'IC-CAB-102',
    name: 'Broadcast Rack Coaxial Patch Loom (Purple)',
    category: 'Electrical & Cabling',
    description:
      'Color-coded high-density coaxial patch loom with labeled terminations for rack-mounted signal routing and mission-critical control rooms.',
    imageUrl: '/products/industrial-item-02.jpeg',
    priceUsd: 11500,
    leadTime: 'Ships in 5–7 business days',
    specs: ['Labeled BNC / DIN terminations', 'High-flex shielded jacket', 'Zero-skew matched lengths'],
    inStock: true,
  },
  {
    id: 'ind-03',
    sku: 'IC-DRL-201',
    name: 'Spiral-Blade Downhole Drill String Stabilizers',
    category: 'Drilling & Oilfield',
    description:
      'Heavy-duty machined steel spiral-blade stabilizers with tungsten-carbide wear pads and API threaded connections for directional drilling.',
    imageUrl: '/products/industrial-item-03.jpeg',
    priceUsd: 22000,
    leadTime: 'Ships in 10–14 business days',
    specs: ['4145H alloy steel body', 'Tungsten-carbide hardfacing', 'API Spec 7-1 connections'],
    inStock: true,
  },
  {
    id: 'ind-04',
    sku: 'IC-CMP-301',
    name: 'Custom Liquid-Cooled Open-Frame Workstation',
    category: 'Industrial Computing',
    description:
      'Open-frame Thermaltake workstation engineered with custom hardline liquid cooling, EKWB water blocks, and 1200W modular PSU for CAD & simulation.',
    imageUrl: '/products/industrial-item-04.jpeg',
    priceUsd: 16500,
    leadTime: 'Built to order (7–10 days)',
    specs: ['Dual-loop hardline cooling', 'EKWB copper water blocks', '1200W 80+ Platinum PSU'],
    inStock: true,
  },
  {
    id: 'ind-05',
    sku: 'IC-CAB-105',
    name: 'Teal Multi-Bundle Coaxial Rack Harness',
    category: 'Electrical & Cabling',
    description:
      'Bundled low-smoke halogen-free coaxial trunking harness neatly dressed for high-density rack installations and industrial automation cabinets.',
    imageUrl: '/products/industrial-item-05.jpeg',
    priceUsd: 10800,
    leadTime: 'Ships in 5–7 business days',
    specs: ['LSZH flame-retardant jacket', 'EMI/RFI braided shielding', 'Pre-dressed trunk bundles'],
    inStock: true,
  },
  {
    id: 'ind-06',
    sku: 'IC-VLV-401',
    name: 'Flanged Stainless Steel OS&Y Gate Valve',
    category: 'Valves & Flow Control',
    description:
      'Heavy-duty bolted-bonnet flanged industrial gate valve designed for corrosive and high-pressure process pipelines.',
    imageUrl: '/products/industrial-item-06.jpeg',
    priceUsd: 13500,
    leadTime: 'In stock — immediate dispatch',
    specs: ['316SS corrosion-resistant body', 'OS&Y rising stem design', 'ANSI raised-face flanges'],
    inStock: true,
  },
  {
    id: 'ind-07',
    sku: 'IC-ENG-501',
    name: 'MAN V12 Industrial & Marine Diesel Engine',
    category: 'Engines & Power',
    description:
      'New 12-cylinder V-configuration turbocharged industrial and marine diesel engine mounted on a heavy timber shipping skid.',
    imageUrl: '/products/industrial-item-07.jpeg',
    priceUsd: 48500,
    leadTime: 'Freight dispatch in 14–21 days',
    specs: ['12-cylinder twin-turbo V12', 'Heavy-duty marine/prime rating', 'Skid-mounted for crating'],
    inStock: true,
  },
  {
    id: 'ind-08',
    sku: 'IC-VLV-408',
    name: '8" Class 600 WCB Flanged Gate Valve w/ Bypass',
    category: 'Valves & Flow Control',
    description:
      'Crated 8-inch ANSI Class 600 cast carbon steel (WCB) gate valve complete with handwheel and external pressure-equalizing bypass assembly.',
    imageUrl: '/products/industrial-item-08.jpeg',
    priceUsd: 18500,
    leadTime: 'In stock — freight ready',
    specs: ['8" bore · ANSI Class 600', 'ASTM A216 WCB cast steel', 'Integrated external bypass'],
    inStock: true,
  },
  {
    id: 'ind-09',
    sku: 'IC-EXT-601',
    name: 'Bimetallic Twin-Screw Extruder Barrels',
    category: 'Extrusion & Machining',
    description:
      'Precision-bored flanged twin-screw extruder barrel sections engineered for high-wear polymer compounding and industrial extrusion lines.',
    imageUrl: '/products/industrial-item-09.jpeg',
    priceUsd: 26500,
    leadTime: 'Ships in 10–14 business days',
    specs: ['HIP bimetallic liner', 'Precision-honed twin bore', 'Bolted heating/cooling flanges'],
    inStock: true,
  },
  {
    id: 'ind-10',
    sku: 'IC-PWR-701',
    name: 'Heavy-Duty Helical Gear Pinion Shafts',
    category: 'Power Transmission',
    description:
      'Precision-ground alloy steel helical gear shafts with keyed drive ends built for high-torque industrial gearboxes and mill drives.',
    imageUrl: '/products/industrial-item-10.jpeg',
    priceUsd: 14900,
    leadTime: 'In stock — ships in 3–5 days',
    specs: ['Case-hardened 4340 alloy steel', 'AGMA precision ground teeth', 'Keyed & splined drive ends'],
    inStock: true,
  },
  {
    id: 'ind-11',
    sku: 'IC-VLV-420',
    name: '20" Class 300 WCB Large-Bore Gate Valve',
    category: 'Valves & Flow Control',
    description:
      'Large-bore 20-inch ANSI Class 300 WCB flanged industrial gate valve for main transmission pipeline isolation and refinery manifolds.',
    imageUrl: '/products/industrial-item-11.jpeg',
    priceUsd: 34000,
    leadTime: 'Freight dispatch in 10–14 days',
    specs: ['20" bore · ANSI Class 300', 'ASTM A216 WCB body', 'Bevel-gear actuator ready'],
    inStock: true,
  },
];
