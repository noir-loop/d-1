import { MenuItem, FrySize, FryFlavour, FrySauce } from "../data/menuData";

export interface DaySchedule {
  day: string; // e.g. "Monday", "Tuesday", etc.
  openTime: string; // "11:00 AM"
  closeTime: string; // "11:00 PM"
  isOpen: boolean;
}

export interface StoreHoursConfig {
  defaultHoursText: string; // "11:00 AM – 11:00 PM"
  isStoreOpenNow: boolean;
  specialAnnouncement: string; // e.g. "New outlet opening in Sector 17!"
  weeklySchedule: DaySchedule[];
}

export interface OutletLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  mapsUrl: string;
  status: "open" | "coming_soon" | "closed";
  isPrimary?: boolean;
  operatingHours: string;
}

export interface AdminSettings {
  ownerPin: string;
}
