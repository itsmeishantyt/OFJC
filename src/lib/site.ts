/**
 * Site-wide information. The single source for name, contact details,
 * navigation and social links. Import from here; never hard-code these.
 *
 * Values marked `DEMO` are placeholders agreed with the client and must be
 * replaced with real data (search the codebase for "DEMO").
 */

export const ESTABLISHED_YEAR = 2004;
export const ADMISSION_SESSION = '2026–27';

const yearsSince = (year: number) => new Date().getFullYear() - year;

export const site = {
  name: 'Orient Flower Junior College',
  shortName: 'OFJC',
  url: 'https://www.orientflower.in',
  description:
    'Orient Flower Junior College, Biswanath Chariali: the first private junior college in Biswanath district. Arts, Science and Commerce under AHSEC, Classes IX–XII.',
  established: ESTABLISHED_YEAR,
  classes: 'Classes IX to XII',
  boards: {
    secondary: 'SEBA (Classes IX–X)',
    higherSecondary: 'AHSEC (Classes XI–XII)',
  },
  motto: 'Excellence Per Se',
  mottoSanskrit: {
    top: 'विद्यार्थी वा तजेत्सुखम्।',
    bottom: 'उद्यमेन हि सिध्यन्ति कार्याणि।',
  },
  tagline: 'Nurturing curious minds and confident hearts since 2004',
  management:
    'Sarvodaya Trust for Education, Research and Development (STERD), registered under the Societies Registration Act XXI of 1860',

  contact: {
    email: 'meenadevi.ofjc@gmail.com',
    phones: [
      { display: '+91 94351-83808', tel: '+919435183808' },
      { display: '+91 70022-64590', tel: '+917002264590' },
    ],
    address: {
      street: 'Borpukhuri T. E. Road, Kochgaon',
      postOffice: 'PO: Chariali',
      locality: 'Biswanath Chariali',
      district: 'Biswanath',
      region: 'Assam',
      postalCode: '784176',
      country: 'IN',
    },
    shortAddress: 'Kochgaon, Biswanath Chariali, Assam 784176',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Orient+Flower+Junior+College+Biswanath+Chariali',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Orient+Flower+Junior+College,+Kochgaon,+Biswanath+Chariali,+Assam+784176&output=embed',
  },

  social: [
    {
      label: 'Facebook',
      short: 'f',
      href: 'https://www.facebook.com/Orient-Flower-Junior-College-1874586986135330',
    },
    { label: 'Instagram', short: 'ig', href: 'https://instagram.com/orient_flower_junior_college' },
    {
      label: 'YouTube',
      short: 'yt',
      href: 'https://www.youtube.com/channel/UCCJTVqjRweCBKWYq_EhW25A',
    },
    {
      label: 'LinkedIn',
      short: 'in',
      href: 'https://www.linkedin.com/company/orient-flower-junior-college',
    },
  ],

  legal: [
    'Permitted by DPI, Govt. of Assam & AHSEC',
    'Registered under the Societies Registration Act XXI, 1860',
    'Tobacco-Free & Anti-Ragging Campus',
  ],

  openHouse: {
    // DEMO: from the template; confirm with the school.
    day: 'Every Saturday',
    hours: '9:00 AM – 12:00 PM',
  },

  stats: [
    { value: String(yearsSince(ESTABLISHED_YEAR)), suffix: '+', label: 'Years of Excellence' },
    { value: '300', suffix: '+', label: 'Students Enrolled' }, // DEMO
    { value: '13', suffix: '+', label: 'Faculty Members' },
    { value: '95', suffix: '%', label: 'AHSEC Pass Rate' }, // DEMO
  ],
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Student Life', href: '/student-life' },
  { label: 'Contact', href: '/contact' },
];

export const utilityNav: NavItem[] = [
  { label: 'Student Portal', href: 'https://studentcorner.darpan.ahseconline.in/login' },
  { label: 'Alumni', href: '/alumni' },
  { label: 'Mandatory Disclosure', href: '/mandatory-disclosure' },
];

export const footerNav: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Student Life', href: '/student-life' },
  { label: 'News', href: '/news' },
  { label: 'Gallery', href: '/gallery' },
];

/** Section sub-navigation shown on inner pages. */
export const sectionNav: Record<string, NavItem[]> = {
  about: [
    { label: 'Our story', href: '/about' },
    { label: 'Vision & mission', href: '/about/vision-mission' },
    { label: 'Leadership', href: '/about/leadership' },
    { label: 'Recognition', href: '/about/recognition' },
  ],
  academics: [
    { label: 'Streams', href: '/academics' },
    { label: 'Departments', href: '/academics/departments' },
    { label: 'Faculty', href: '/academics/faculty' },
    { label: 'Examinations', href: '/academics/examinations' },
    { label: 'Results', href: '/academics/results' },
  ],
  admissions: [
    { label: 'How to apply', href: '/admissions' },
    { label: 'Scholarships', href: '/admissions/scholarships' },
    { label: 'Apply online', href: '/admissions/apply' },
  ],
  facilities: [
    { label: 'Overview', href: '/facilities' },
    { label: 'Hostels', href: '/facilities/hostel' },
  ],
  studentLife: [
    { label: 'Overview', href: '/student-life' },
    { label: 'Wellness', href: '/student-life/wellness' },
    { label: 'Mentors', href: '/student-life/mentors' },
    { label: 'The Orient magazine', href: '/student-life/magazine' },
    { label: 'The Orient Award', href: '/student-life/orient-award' },
    { label: 'Gallery', href: '/gallery' },
  ],
};

export const downloads = {
  admissionForm: { label: 'College admission form', href: '/downloads/College_Admisison_Form.pdf' },
  admissionFees: {
    label: 'Admission fee details',
    href: '/downloads/OFJC_Admission_Fees_Details.pdf',
  },
  hostelForm: { label: 'Hostel admission form', href: '/downloads/Hostel_Admisison_Form.pdf' },
  hostelFees: { label: 'Hostel fee details', href: '/downloads/Hostel_Admission_Fees_Details.pdf' },
} as const;
