export const business = {
  phone: '9321220029',
  phoneDisplay: '93212 20029',
  email: 'sumanenterprises3229@gmail.com',
  address: 'Room no 7/A, Secretary Doctor Chawl, Aarey Rd, Near Railway Subway, Goregaon West, Mumbai - 400104',
  whatsapp: 'https://wa.me/919321220029',
  areas: 'Mumbai & Thane',
};

export const products = [
  { title: 'Gas Stoves', subtitle: '2, 3 & 4 burner', image: '/images/Stainless Steel Four-Burner Gas Cooktop.png', accent: 'Everyday essentials with dependable flame control.' },
  { title: 'Gas Hobs', subtitle: 'Built-in cooking', image: '/images/Sleek Four-Burner Gas Cooktop.png', accent: 'Clean, integrated surfaces for modern kitchens.' },
  { title: 'Cooking Ranges', subtitle: 'With oven', image: '/images/Stainless Steel Commercial Range Oven.png', accent: 'Full-size cooking for ambitious home kitchens.' },
  { title: 'Spare Parts', subtitle: '& accessories', image: '/images/Professional Gas Stove Spare Parts Service Ad.png', accent: 'The right replacement for a safer, better fit.' },
];

export const services = [
  { title: 'Installation & setup', description: 'Get your stove, hob or cooking range installed with care and tested before use.', icon: 'tools' },
  { title: 'Service & maintenance', description: 'Keep your kitchen appliances performing cleanly with attentive scheduled care.', icon: 'settings' },
  { title: 'Repair & troubleshooting', description: 'A practical diagnosis for ignition, flame, burner, gas line and performance issues.', icon: 'flame' },
  { title: 'Spare parts replacement', description: 'Replace worn components with compatible parts selected for your appliance.', icon: 'shield' },
];

export const testimonials = [
  { name: 'Rohit Sharma', quote: 'Excellent service! My hob was repaired quickly at a reasonable cost.' },
  { name: 'Priya Mehta', quote: 'Very professional team. Installation was smooth and on time.' },
  { name: 'Amit Desai', quote: 'Reliable and prompt service. Highly recommend Suman Enterprises.' },
];

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', children: [{ label: 'Gas Stoves', href: '/products#gas-stoves' }, { label: 'Gas Hobs', href: '/products#gas-hobs' }, { label: 'Cooking Ranges', href: '/products#cooking-ranges' }, { label: 'Spare Parts', href: '/products#spare-parts' }] },
  { label: 'Services', href: '/services', children: [{ label: 'Installation', href: '/services#installation' }, { label: 'Repair', href: '/services#repair' }, { label: 'Maintenance', href: '/services#maintenance' }, { label: 'Spare parts', href: '/services#spare-parts' }] },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
