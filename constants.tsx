
import { Mother, Child, DoseStatus, CarouselItem, Notification, Hospital, CatalogItem, CommunityPost } from './types';

export const MOCK_MOTHER_DATA: Mother = {
  name: "Grace Nakiyingi",
  age: 29,
  residence: "Wakiso, Kampala",
  contact: "0700 123456",
  region: "Central Uganda",
  birthHospital: "Mulago National Referral Hospital",
  photoUrl: "https://randomuser.me/api/portraits/women/68.jpg"
};

const DEFAULT_ACHIEVEMENTS = [
  { id: '1', title: 'Birth Hero', icon: 'fa-baby', unlocked: true, description: 'Completed all doses at birth.' },
  { id: '2', title: 'On Time Specialist', icon: 'fa-clock', unlocked: true, description: 'First 3 doses received exactly on schedule.' },
  { id: '3', title: 'Halfway Point', icon: 'fa-star', unlocked: false, description: 'Reach 50% of the immunization journey.' }
];

export const MOCK_CHILDREN_DATA: Child[] = [
  {
    id: 'maria',
    name: 'Maria Auma',
    dob: '2024-08-15',
    gender: 'Female',
    photoUrl: 'https://randomuser.me/api/portraits/women/1.jpg', 
    progress: 30,
    achievements: DEFAULT_ACHIEVEMENTS,
    nextDose: {
      name: 'Pentavalent 1',
      due: '2024-11-20',
      status: DoseStatus.Overdue 
    },
    timeline: [
      { dose: 'BCG', due: '2024-08-15', administered: '2024-08-15', status: DoseStatus.Completed, notes: 'Prevents severe tuberculosis forms.', symptoms: [{ date: '2024-08-16', symptom: 'Mild Fever', severity: 'Low', notes: 'Settled after breastfeeding.' }] },
      { dose: 'Oral Polio Vaccine 0', due: '2024-08-15', administered: '2024-08-15', status: DoseStatus.Completed, notes: 'Given at birth.' },
      { dose: 'Pentavalent 1', due: '2024-09-26', administered: null, status: DoseStatus.Overdue, notes: 'DPT, Hep B, Hib.' }
    ]
  }
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  { id: '1', author: 'Sarah Namara', avatar: 'https://randomuser.me/api/portraits/women/12.jpg', content: 'Does anyone have tips for calming a baby after the 6-week PCV shot? Maria had a little fever today.', time: '10m ago', likes: 12, comments: 4 },
  { id: '2', author: 'Nurse Joy', avatar: 'https://randomuser.me/api/portraits/women/33.jpg', content: 'Remember to stay hydrated and keep breastfeeding after vaccination! It helps the baby feel secure.', time: '1h ago', likes: 45, comments: 2 }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'emergency-1', type: 'emergency', text: "HEALTH ALERT: Measles outbreak confirmed in Mpigi. Ensure MR1 is up to date.", status: 'danger', timestamp: '1 hour ago' },
  { id: '1', type: 'urgent', text: "Pentavalent 1 for Maria is overdue (2024-09-26).", status: 'danger', timestamp: '2 hours ago' }
];

export const MOCK_HOSPITALS: Hospital[] = [
  { id: '1', name: 'Mulago National Referral Hospital', type: 'National', location: 'Mulago Hill, Kampala', distance: '3.2 km', contact: '+256 414 554001', coordinates: { lat: 0.3382, lng: 32.5761 } },
  { id: '2', name: 'Mbarara Regional Referral Hospital', type: 'Regional', location: 'Mbarara City Central', distance: '268 km', contact: '+256 485 420020', coordinates: { lat: -0.6067, lng: 30.6554 } },
  { id: '3', name: 'Jinja Regional Referral Hospital', type: 'Regional', location: 'Jinja City, Nile Avenue', distance: '80 km', contact: '+256 434 120440', coordinates: { lat: 0.4244, lng: 33.2042 } },
  { id: '4', name: 'Gulu Regional Referral Hospital', type: 'Regional', location: 'Gulu City Central', distance: '332 km', contact: '+256 471 432024', coordinates: { lat: 2.7747, lng: 32.2990 } },
  { id: '5', name: 'Case Hospital', type: 'Private', location: 'Buganda Road, Kampala', distance: '1.2 km', contact: '+256 312 250700', coordinates: { lat: 0.3162, lng: 32.5761 } },
  { id: '6', name: 'International Hospital Kampala (IHK)', type: 'Private', location: 'Namuwongo, Kampala', distance: '4.5 km', contact: '+256 312 200400', coordinates: { lat: 0.3061, lng: 32.6066 } },
  { id: '7', name: 'Lacor Hospital', type: 'Private', location: 'Gulu - Juba Road', distance: '336 km', contact: '+256 471 432311', coordinates: { lat: 2.7667, lng: 32.2500 } },
  { id: '8', name: 'Mbale Regional Referral Hospital', type: 'Regional', location: 'Mbale City Central', distance: '225 km', contact: '+256 454 433315', coordinates: { lat: 1.0775, lng: 34.1744 } },
  { id: '9', name: 'Fort Portal Regional Referral Hospital', type: 'Regional', location: 'Fort Portal City', distance: '295 km', contact: '+256 483 422030', coordinates: { lat: 0.6553, lng: 30.2731 } },
  { id: '10', name: 'Kiwatule Health Centre IV', type: 'HC IV', location: 'Kiwatule, Nakawa Division', distance: '6.8 km', contact: '+256 701 445566', coordinates: { lat: 0.3667, lng: 32.6189 } },
  { id: '11', name: 'Naguru China-Uganda Friendship Hospital', type: 'National', location: 'Naguru Hill, Kampala', distance: '5.2 km', contact: '+256 414 285554', coordinates: { lat: 0.3392, lng: 32.6075 } },
  { id: '12', name: 'Entebbe General Hospital', type: 'Regional', location: 'Entebbe Town Central', distance: '35 km', contact: '+256 414 320121', coordinates: { lat: 0.0520, lng: 32.4637 } },
  { id: '13', name: 'Soroti Regional Referral Hospital', type: 'Regional', location: 'Soroti City', distance: '290 km', contact: '+256 454 461011', coordinates: { lat: 1.7144, lng: 33.6111 } },
  { id: '14', name: 'Arua Regional Referral Hospital', type: 'Regional', location: 'Arua City Central', distance: '475 km', contact: '+256 476 420019', coordinates: { lat: 3.0303, lng: 30.9111 } }
];

export const VACCINE_CATALOG: CatalogItem[] = [
  { age: 'Birth', vaccines: [{ name: 'BCG', prevents: 'Tuberculosis' }, { name: 'OPV 0', prevents: 'Polio' }] }
];

export const MOCK_CAROUSEL_DATA: CarouselItem[] = [
  { 
    title: "Regional Polio Drive", 
    description: "National door-to-door vaccination campaign starting this Friday in Wakiso district.", 
    img: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=1200&q=80", 
    color: 'vax-secondary' 
  },
  { 
    title: "Healthy Twins, Happy Future!", 
    description: "Multi-child vaccination packages now available with family counseling at local clinics.", 
    img: "https://images.unsplash.com/photo-1591578539391-e31dec8ae60a?auto=format&fit=crop&w=1200&q=80", 
    color: 'vax-primary' 
  },
  { 
    title: "Nutrition Workshop", 
    description: "Join us for a community nutrition and breastfeeding session at Mulago Hospital Station B.", 
    img: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=1200&q=80", 
    color: 'vax-accent' 
  }
];
