export type Person = {
  slug: string;
  name: string;
  role: string;
  phone: string;
  phoneHref: string;
  email: string;
  photo?: string;
  bio: string;
};

export const team: Person[] = [
  {
    slug: "lee-hitchcock",
    name: "Lee Hitchcock",
    role: "Director / Licensee",
    phone: "+61 421 483 939",
    phoneHref: "tel:+61421483939",
    email: "lee@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/lee-683x1024.jpg",
    bio: "Lee started The Property Project in July 2017 with her husband Carl. In the twelve years before that, she progressed through property management, helped first home buyers into the market, and lectured in the property industry.\n\nAs the company licensee and triennial licence holder, her knowledge and the way she applies it run deep. She now teaches others to do the same. Her approach to business and customer care helped her build a brand that sellers, buyers, tenants, and employees seek out.\n\nShe is passionate about the property industry and the idea that everyone should have a home. She works closely with Carl, volunteering her time through the Doorways Homeless Assistance Program to provide assistance and food to people who are disadvantaged, displaced, or homeless. Profit from the enterprise is directed to that support.\n\nHer drive comes from growing up in a family business, where she learned the work hands-on from a young age. Her energy and entrepreneurial spirit continue to shape the agency.",
  },
  {
    slug: "carl-casilli",
    name: "Carl Casilli",
    role: "Director / Owner",
    phone: "+61 403 009 814",
    phoneHref: "tel:+61403009814",
    email: "carl@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/carl-683x1024.jpg",
    bio: "Carl is a director and owner of The Property Project.",
  },
  {
    slug: "gail-hitchcock",
    name: "Gail Hitchcock",
    role: "General Accounts",
    phone: "+61 412 068 101",
    phoneHref: "tel:+61412068101",
    email: "info@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/gail.jpg",
    bio: "Gail looks after general accounts for the agency.",
  },
  {
    slug: "kristy-hitchcock",
    name: "Kristy Hitchcock",
    role: "Portfolio Assistant – Inspection Specialist",
    phone: "+61 406 256 945",
    phoneHref: "tel:+61406256945",
    email: "hello@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/kristy-683x1024.jpg",
    bio: "Kristy is a portfolio assistant and the inspection specialist.",
  },
  {
    slug: "marvin-gonzales",
    name: "Marvin Gonzales",
    role: "Sales Administration",
    phone: "+61 403 009 814",
    phoneHref: "tel:+61403009814",
    email: "admin@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/marvin.jpg",
    bio: "Marvin supports the sales team with administration.",
  },
  {
    slug: "melissa-tumbiga",
    name: "Melissa Tumbiga",
    role: "Property Management Support",
    phone: "+61 406 256 945",
    phoneHref: "tel:+61406256945",
    email: "support@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/melissa-1024x764.jpg",
    bio: "Melissa provides property management support.",
  },
  {
    slug: "samantha-withnell",
    name: "Samantha Withnell",
    role: "Head of Property Management & Business Development",
    phone: "0433 924 318",
    phoneHref: "tel:+61433924318",
    email: "samantha@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/samantha-683x1024.jpg",
    bio: "Samantha leads property management and business development.",
  },
  {
    slug: "sandy-burke",
    name: "Sandy Burke",
    role: "Portfolio Manager",
    phone: "+61 405 416 857",
    phoneHref: "tel:+61405416857",
    email: "sandy@thepropertyproject.com.au",
    photo: "https://thepropertyproject.com.au/wp-content/uploads/2026/06/sandy-683x1024.jpg",
    bio: "Sandy is a portfolio manager, and a contact for homes offered for lease.",
  },
];

export function getPersonByName(name: string): Person | undefined {
  const key = name.trim().toLowerCase();
  return team.find((person) => person.name.toLowerCase() === key);
}

export function getPerson(slug: string): Person | undefined {
  return team.find((person) => person.slug === slug);
}
