
export enum DoseStatus {
  Completed = 'Completed',
  Overdue = 'Overdue',
  Pending = 'Pending',
  DueSoon = 'Due Soon'
}

export type AppTheme = 'default' | 'midnight' | 'nature' | 'sunset';

export interface SymptomLog {
  date: string;
  symptom: string;
  severity: 'Low' | 'Medium' | 'High';
  notes: string;
}

export interface VaccineDose {
  dose: string;
  due: string;
  administered: string | null;
  status: DoseStatus;
  notes: string;
  symptoms?: SymptomLog[];
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  unlocked: boolean;
  description: string;
}

export interface Child {
  id: string;
  name: string;
  dob: string;
  gender: 'Male' | 'Female';
  photoUrl: string;
  progress: number;
  nextDose: {
    name: string;
    due: string;
    status: DoseStatus;
  };
  timeline: VaccineDose[];
  achievements?: Achievement[];
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  content: string;
  time: string;
  likes: number;
  comments: number;
}

export interface Mother {
  name: string;
  age: number;
  residence: string;
  contact: string;
  region: string;
  birthHospital: string;
  photoUrl: string;
}

export interface Notification {
  id: string;
  type: 'urgent' | 'general' | 'emergency';
  text: string;
  status: 'danger' | 'warning' | 'info' | 'success';
  timestamp: string;
}

export interface CarouselItem {
  title: string;
  description: string;
  img: string;
  color: string;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'National' | 'Regional' | 'Private' | 'HC IV' | 'Clinic';
  location: string;
  distance: string;
  contact: string;
  coordinates: { lat: number; lng: number };
}

export interface CatalogItem {
  age: string;
  vaccines: {
    name: string;
    prevents: string;
  }[];
}
