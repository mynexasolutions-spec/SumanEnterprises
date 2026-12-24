export const business = {
  phone: '9321220029',
  phoneDisplay: '93212 20029',
  email: 'sumanenterprises3229@gmail.com',
  address: 'Room no 7/A, Secretary Doctor Chawl, Aarey Rd, Near Railway Subway, Goregaon West, Mumbai - 400104',
  whatsapp: 'https://wa.me/919321220029',
  whatsappLink: 'https://wa.me/919321220029?text=Hello%20Quick%20Gas%20Expert%20Service%2C%20I%20need%20gas%20repair%20assistance.',
  areas: 'Mumbai & Thane',
};

export const services = [
  {
    title: 'Gas Stove Repair',
    description: 'Fast diagnosis for burner, ignition, flame, gas line, and everyday performance issues.',
    icon: 'flame',
    image: '/images/Gas Stove Repair & Service.png',
  },
  {
    title: 'Gas Hob Repair',
    description: 'Diagnosis and repair for ignition, flame, and burner issues on built-in hobs.',
    icon: 'settings',
    image: '/images/Hob Top Repair & Service Promo.png',
  },
  {
    title: 'Cooking Range Service',
    description: 'Reliable service and installation support for cooking ranges, burners, ovens, and controls.',
    icon: 'tools',
    image: '/images/Cooking Range Repair & Service.png',
  },
  {
    title: 'Deep Cleaning',
    description: 'Thorough cleaning for gas stoves and hobs to help restore their performance.',
    icon: 'shield',
    image: '/images/Burner Cleaning & Service Advertisement.png',
  },
  {
    title: 'Appliance Installation',
    description: 'Careful installation and setup of gas stoves, hobs, and cooking ranges.',
    icon: 'tools',
    image: '/images/Suman Enterprises Hob Installation Service.png',
  },
  {
    title: 'Service & Maintenance',
    description: 'Ongoing care, safety checks, and maintenance for your cooking appliances.',
    icon: 'settings',
    image: '/images/Professional Gas Safety Inspection Poster.png',
  },
] as const;

export const testimonials = [
  { name: 'Rohit Sharma', quote: 'Excellent service! My hob was repaired quickly at a reasonable cost.' },
  { name: 'Priya Mehta', quote: 'Very professional team. Installation was smooth and on time.' },
  { name: 'Amit Desai', quote: 'Reliable and prompt service. Highly recommend Suman Enterprises.' },
];

export const serviceSteps = [
  { image: '/images/Modern Kitchen Cooktop with Blue Flames.png', title: 'Book Your Service', text: 'Call, WhatsApp, or fill out the form. Share your appliance issue and preferred time.' },
  { image: '/images/Suman Enterprises Hob Installation Service.png', title: 'Technician Visits', text: 'We arrange a convenient doorstep visit at your location in Mumbai or Thane.' },
  { image: '/images/Gas Stove Repair & Service.png', title: 'Service & Test', text: 'We repair or clean your appliance and check its performance before leaving.' },
] as const;

export const frequentlyAskedQuestions = [
  { question: 'What appliances do you repair?', answer: 'We service and repair gas stoves, built-in hobs, and cooking ranges.' },
  { question: 'Do you offer deep cleaning and installation?', answer: 'Yes. Contact us for deep cleaning, installation, maintenance, or repair of your cooking appliance.' },
  { question: 'Which areas do you cover?', answer: 'We provide doorstep service across Mumbai and Thane. Share your locality when you contact us to confirm availability.' },
  { question: 'How quickly can I book a visit?', answer: 'Same-day service may be available depending on your location and our schedule. Call or WhatsApp us to check.' },
  { question: 'What should I share when booking?', answer: 'Let us know your locality, the type of appliance, what needs attention, and your preferred time for a visit.' },
  { question: 'How can I contact your team?', answer: 'Call or message us on WhatsApp, or use the enquiry form on our contact page.' },
] as const;

export const navItems = [
  { label: 'Services', href: '/services' },
  { label: 'About Us', href: '/about' },
  { label: 'Process', href: '/process' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'FAQ', href: '/faq' },
] as const;
