// Central data source for all clinic services & pricing.
// Sourced from the Aastha Nature Cure Clinic rate card — update freely.

export const consultationFee = { label: 'General Consultation', price: 500 };

export const serviceCategories = [
  {
    id: 'physiotherapy',
    title: 'Physiotherapy',
    icon: 'Activity',
    blurb: 'Targeted electro & manual therapy to relieve pain and restore movement.',
    items: [
      { name: 'UST — Ultrasound Therapy', price: 150 },
      { name: 'IFT — Interferential Therapy', price: 200 },
      { name: 'TENS — Nerve Stimulation', price: 150 },
      { name: 'MST — Muscle Stimulation Therapy', price: 150 },
      { name: 'MHT — Moist Heat Therapy', price: 100 },
      { name: 'Traction Therapy', price: 150 },
      { name: 'IR — Infrared Therapy', price: 150 },
    ],
  },
  {
    id: 'exercise',
    title: 'Exercise Therapy',
    icon: 'Dumbbell',
    blurb: 'Guided movement therapy to rebuild strength, balance and flexibility.',
    items: [
      { name: 'Active Exercise', price: 200 },
      { name: 'Passive Exercise', price: 400 },
    ],
  },
  {
    id: 'acupuncture',
    title: 'Acupuncture & Cupping',
    icon: 'Sparkle',
    blurb: 'Traditional needle & suction therapy to unblock energy pathways.',
    items: [
      { name: 'Acupuncture', price: 500 },
      { name: 'Cupping Therapy', price: 150 },
    ],
  },
  {
    id: 'natural-therapies',
    title: 'Natural Therapies',
    icon: 'Leaf',
    blurb: 'Classical nature-cure treatments — massage, hydrotherapy and cleansing.',
    items: [
      { name: 'Full Body Massage (Therapeutic) — 60 min', price: 1300 },
      { name: 'Full Body Massage (Therapeutic) — 90 min', price: 1700 },
      { name: 'Partial Massage — 15 min', price: 500 },
      { name: 'Partial Massage — 30 min', price: 750 },
      { name: 'Partial Massage — 45 min', price: 1000 },
      { name: 'Steam Bath', price: 400 },
      { name: 'Shirodhara (Therapeutic)', price: 1800 },
      { name: 'Hip Bath — Cold', price: 150 },
      { name: 'Hip Bath — Hot / Neutral', price: 400 },
      { name: 'Hot Foot Bath', price: 200 },
      { name: 'Enema', price: 350 },
      { name: 'Therapeutic Packs', price: '100 – 200' },
      { name: 'Kunjal Kriya', price: 100 },
      { name: 'Jalneti / Sutra Neti', price: 100 },
    ],
  },
  {
    id: 'yoga',
    title: 'Therapeutic & General Yoga',
    icon: 'Flower2',
    blurb: 'Breath, posture and cleansing practices for lasting vitality.',
    items: [
      { name: 'Therapeutic Yoga — Per Sitting', price: 500 },
      { name: 'General Yoga — Monthly', price: 2500 },
      { name: 'General Yoga — Quarterly', price: 8000 },
      { name: 'General Yoga — Half Yearly', price: 12000 },
      { name: 'General Yoga — Yearly', price: 20000 },
      { name: 'Shankhaprakshalana', price: 3000 },
    ],
  },
  {
    id: 'packages',
    title: 'Treatment Packages',
    icon: 'PackageCheck',
    blurb: 'Bundled therapies designed for faster, more complete recovery.',
    items: [
      { name: 'Physiotherapy Package', price: 500 },
      { name: 'Physiotherapy + Cupping Package', price: 600 },
      { name: 'Physiotherapy + Acupuncture Package', price: 900 },
      { name: 'Physiotherapy + Acupuncture + Massage (20–30 min)', price: 1200 },
      { name: 'Physiotherapy + Massage (20–30 min)', price: 1000 },
      { name: 'Full Body Massage Package — 10 sittings (60 min)', price: 11000 },
      { name: 'Full Body Massage + Steam Bath Package — 10 sittings', price: 13000 },
    ],
  },
];

export const inPatientCare = {
  roomOnly: {
    title: 'Room Charge Only',
    items: [
      { name: 'General Room', price: 500, unit: '/day' },
      { name: 'Single Cabin (Non-Attached)', price: 1000, unit: '/day' },
      { name: 'Single Cabin (Attached)', price: 1500, unit: '/day' },
    ],
  },
  roomWithTreatment: {
    title: 'Room + Full Treatment Package',
    items: [
      { name: 'General Bed with all treatments', price: 2800, unit: '/day' },
      { name: 'Single Cabin (Non-Attached) with all treatments', price: 3300, unit: '/day' },
      { name: 'Single Cabin (Attached) with all treatments', price: 3800, unit: '/day' },
    ],
  },
  includes: 'Doctor fee, nursing charge, room charge and daily treatment sessions.',
  excludes: 'Acupuncture needles, wellness oils, food and other retail products.',
};

export const clinicInfo = {
  name: 'Aastha Nature Cure Clinic',
  legalName: 'Aastha Nature Cure Clinic Pvt. Ltd.',
  tagline: 'स्वस्थं जीवनम्',
  taglineEn: 'A Healthy Life, Naturally',
  phones: ['+977-1-4017787', '+977-1-4017788'],
  email: 'aasthanaturecure6@gmail.com',
  address: 'Kathmandu, Nepal',
  hours: 'Sun – Fri: 7:00 AM – 6:00 PM · Sat: 8:00 AM – 1:00 PM',
  discountNote:
    'Underprivileged and elderly patients receive 10% free treatment with a recommendation letter from the concerned authority.',
};

export const appointmentServiceOptions = [
  'General Consultation',
  'Physiotherapy',
  'Exercise Therapy',
  'Acupuncture & Cupping',
  'Massage Therapy',
  'Steam Bath',
  'Shirodhara',
  'Hip Bath / Hydrotherapy',
  'Therapeutic Yoga',
  'General Yoga Program',
  'Treatment Package',
  'In-Patient Care',
  'Other',
];
