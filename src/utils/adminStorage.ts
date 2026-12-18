import { MenuItem, FrySize, FryFlavour, FrySauce, OTHER_MENU_ITEMS, FRY_SIZES, FRY_FLAVOURS, FRY_SAUCES } from "../data/menuData";
import { StoreHoursConfig, OutletLocation, AdminSettings } from "../types/adminTypes";
import { FALLBACK_IMAGES } from "./imageUtils";

const MENU_VERSION = 3;

const KEYS = {
  MENU_ITEMS: "diazi_admin_menu_items_v3",
  FRY_SIZES: "diazi_admin_fry_sizes_v3",
  FRY_FLAVOURS: "diazi_admin_fry_flavours_v3",
  FRY_SAUCES: "diazi_admin_fry_sauces_v3",
  STORE_HOURS: "diazi_admin_store_hours",
  OUTLETS: "diazi_admin_outlets",
  ADMIN_SETTINGS: "diazi_admin_settings",
};

export const DEFAULT_STORE_HOURS: StoreHoursConfig = {
  defaultHoursText: "11:00 AM – 11:00 PM",
  isStoreOpenNow: true,
  specialAnnouncement: "🔥 Hot & Crispy Fries Served Daily • Free Dipping Sauces with Every Cone!",
  weeklySchedule: [
    { day: "Monday", openTime: "11:00 AM", closeTime: "11:00 PM", isOpen: true },
    { day: "Tuesday", openTime: "11:00 AM", closeTime: "11:00 PM", isOpen: true },
    { day: "Wednesday", openTime: "11:00 AM", closeTime: "11:00 PM", isOpen: true },
    { day: "Thursday", openTime: "11:00 AM", closeTime: "11:00 PM", isOpen: true },
    { day: "Friday", openTime: "11:00 AM", closeTime: "11:30 PM", isOpen: true },
    { day: "Saturday", openTime: "11:00 AM", closeTime: "11:30 PM", isOpen: true },
    { day: "Sunday", openTime: "11:00 AM", closeTime: "11:00 PM", isOpen: true },
  ],
};

export const DEFAULT_OUTLETS: OutletLocation[] = [
  {
    id: "outlet-main-1",
    name: "Main Flagship Outlet - DIAZI French Fries Co.",
    address: "Shop 12, Food Street Market, Near Central Mall",
    city: "Mohali / Chandigarh",
    phone: "+91 98765 43210",
    mapsUrl: "https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c",
    status: "open",
    isPrimary: true,
    operatingHours: "11:00 AM – 11:00 PM Daily",
  },
  {
    id: "outlet-sector-17",
    name: "DIAZI Express Drive-Thru & Kiosk",
    address: "Booth 45, Sector 17-C Plaza",
    city: "Chandigarh",
    phone: "+91 98765 43211",
    mapsUrl: "https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c",
    status: "coming_soon",
    isPrimary: false,
    operatingHours: "Opening Next Month! (11 AM – Midnight)",
  },
];

export const DEFAULT_ADMIN_SETTINGS: AdminSettings = {
  ownerPin: "1234",
};

// --- Storage Helper Functions ---

export function getStoredMenuItems(): MenuItem[] {
  try {
    const raw = localStorage.getItem(KEYS.MENU_ITEMS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((item) => {
          const defaultMatch = OTHER_MENU_ITEMS.find((d) => d.id === item.id);
          const hasLegacyAsset = typeof item.image === "string" && item.image.includes("regenerated_image_1793038664367");
          return {
            ...item,
            isPopular: typeof item.isPopular === "boolean" ? item.isPopular : (defaultMatch?.isPopular ?? false),
            image: !hasLegacyAsset && item.image && item.image.trim().length > 5
              ? item.image
              : (defaultMatch?.image || FALLBACK_IMAGES[item.category] || FALLBACK_IMAGES.default),
          };
        });
      }
    }
  } catch (e) {
    console.warn("Failed to parse stored menu items", e);
  }
  return OTHER_MENU_ITEMS;
}

export function saveStoredMenuItems(items: MenuItem[]): void {
  localStorage.setItem(KEYS.MENU_ITEMS, JSON.stringify(items));
}

export function getStoredFrySizes(): FrySize[] {
  try {
    const raw = localStorage.getItem(KEYS.FRY_SIZES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse stored fry sizes", e);
  }
  return FRY_SIZES;
}

export function saveStoredFrySizes(sizes: FrySize[]): void {
  localStorage.setItem(KEYS.FRY_SIZES, JSON.stringify(sizes));
}

export function getStoredFryFlavours(): FryFlavour[] {
  try {
    const raw = localStorage.getItem(KEYS.FRY_FLAVOURS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse stored fry flavours", e);
  }
  return FRY_FLAVOURS;
}

export function saveStoredFryFlavours(flavours: FryFlavour[]): void {
  localStorage.setItem(KEYS.FRY_FLAVOURS, JSON.stringify(flavours));
}

export function getStoredFrySauces(): FrySauce[] {
  try {
    const raw = localStorage.getItem(KEYS.FRY_SAUCES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse stored fry sauces", e);
  }
  return FRY_SAUCES;
}

export function saveStoredFrySauces(sauces: FrySauce[]): void {
  localStorage.setItem(KEYS.FRY_SAUCES, JSON.stringify(sauces));
}

export function getStoredStoreHours(): StoreHoursConfig {
  try {
    const raw = localStorage.getItem(KEYS.STORE_HOURS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse store hours", e);
  }
  return DEFAULT_STORE_HOURS;
}

export function saveStoredStoreHours(config: StoreHoursConfig): void {
  localStorage.setItem(KEYS.STORE_HOURS, JSON.stringify(config));
}

export function getStoredOutlets(): OutletLocation[] {
  try {
    const raw = localStorage.getItem(KEYS.OUTLETS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse outlets", e);
  }
  return DEFAULT_OUTLETS;
}

export function saveStoredOutlets(outlets: OutletLocation[]): void {
  localStorage.setItem(KEYS.OUTLETS, JSON.stringify(outlets));
}

export function getStoredAdminSettings(): AdminSettings {
  try {
    const raw = localStorage.getItem(KEYS.ADMIN_SETTINGS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.ownerPin) return parsed;
    }
  } catch (e) {
    console.warn("Failed to parse admin settings", e);
  }
  return DEFAULT_ADMIN_SETTINGS;
}

export function saveStoredAdminSettings(settings: AdminSettings): void {
  localStorage.setItem(KEYS.ADMIN_SETTINGS, JSON.stringify(settings));
}

export function resetAllAdminDataToDefault(): void {
  localStorage.removeItem(KEYS.MENU_ITEMS);
  localStorage.removeItem(KEYS.FRY_SIZES);
  localStorage.removeItem(KEYS.FRY_FLAVOURS);
  localStorage.removeItem(KEYS.FRY_SAUCES);
  localStorage.removeItem(KEYS.STORE_HOURS);
  localStorage.removeItem(KEYS.OUTLETS);
  localStorage.removeItem(KEYS.ADMIN_SETTINGS);
  syncAllAdminDataToServer();
}

export async function syncAllAdminDataToServer() {
  try {
    const payload = {
      menuVersion: MENU_VERSION,
      menuItems: getStoredMenuItems(),
      frySizes: getStoredFrySizes(),
      fryFlavours: getStoredFryFlavours(),
      frySauces: getStoredFrySauces(),
      storeHours: getStoredStoreHours(),
      outlets: getStoredOutlets(),
      adminSettings: getStoredAdminSettings(),
    };
    await fetch("/api/admin/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (e) {
    console.warn("Failed to sync admin data to server", e);
  }
}

export async function fetchAllAdminDataFromServer(): Promise<any | null> {
  try {
    const res = await fetch("/api/admin/data", { headers: { Accept: "application/json" } });
    const contentType = res.headers.get("content-type") || "";
    if (res.ok && contentType.includes("application/json")) {
      const data = await res.json();
      if (data && Object.keys(data).length > 0 && data.menuVersion === MENU_VERSION) {
        if (data.menuItems) localStorage.setItem(KEYS.MENU_ITEMS, JSON.stringify(data.menuItems));
        if (data.frySizes) localStorage.setItem(KEYS.FRY_SIZES, JSON.stringify(data.frySizes));
        if (data.fryFlavours) localStorage.setItem(KEYS.FRY_FLAVOURS, JSON.stringify(data.fryFlavours));
        if (data.frySauces) localStorage.setItem(KEYS.FRY_SAUCES, JSON.stringify(data.frySauces));
        if (data.storeHours) localStorage.setItem(KEYS.STORE_HOURS, JSON.stringify(data.storeHours));
        if (data.outlets) localStorage.setItem(KEYS.OUTLETS, JSON.stringify(data.outlets));
        if (data.adminSettings) localStorage.setItem(KEYS.ADMIN_SETTINGS, JSON.stringify(data.adminSettings));
        return data;
      }
    }
  } catch {
    // Fallback gracefully to bundled/local menu data
  }
  return null;
}

