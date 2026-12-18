import cheesyMasalaImg from "../assets/images/cheesy-masala-fries.webp";

export interface FrySize {
  id: "regular" | "large" | "jumbo";
  name: string;
  tagline: string;
  serves: string;
  price: number;
  weight: string;
  image: string;
  coneScale: number;
}

export interface FryFlavour {
  id: string;
  name: string;
  description: string;
  spiceLevel: 0 | 1 | 2 | 3;
  tag: string;
  accentColor: string;
  image: string;
  popular?: boolean;
}

export interface FrySauce {
  id: string;
  name: string;
  description: string;
  accentColor: string;
  image: string;
  spiceLevel: 0 | 1 | 2;
  popular?: boolean;
}

export interface MenuItem {
  id: string;
  category: "fries-loaded" | "toasties" | "coffee";
  name: string;
  price: number;
  description: string;
  image: string;
  badge?: string;
  isPopular: boolean;
  veg: boolean;
  spiceLevel?: 0 | 1 | 2 | 3;
  prepTime?: string;
  options?: {
    name: string;
    choices: { label: string; price: number }[];
  }[];
}

export interface CustomFryOrder {
  id: string;
  size: FrySize;
  flavour: FryFlavour;
  sauces: FrySauce[]; // Exactly 2 free sauces
  specialInstructions: string;
  quantity: number;
  totalPrice: number;
}

export interface CartItem {
  cartId: string;
  itemType: "custom-fries" | "menu-item";
  item: MenuItem | CustomFryOrder;
  quantity: number;
  unitPrice: number;
  specialInstructions?: string;
  selectedOptions?: Record<string, string>;
}

export const FRY_SIZES: FrySize[] = [
  {
    id: "regular",
    name: "Regular",
    tagline: "Single Pack",
    serves: "1 Person",
    price: 99,
    weight: "Single Pack",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fm=webp&fit=crop&w=360&q=75",
    coneScale: 0.82,
  },
  {
    id: "large",
    name: "Large",
    tagline: "Couple Pack",
    serves: "1-2 People",
    price: 129,
    weight: "Couple Pack",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fm=webp&fit=crop&w=360&q=75",
    coneScale: 1.0,
  },
  {
    id: "jumbo",
    name: "Jumbo",
    tagline: "Family Pack",
    serves: "2-4 People",
    price: 149,
    weight: "Family Pack",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fm=webp&fit=crop&w=360&q=75",
    coneScale: 1.2,
  },
];

export const FRY_FLAVOURS: FryFlavour[] = [
  {
    id: "peri-peri",
    name: "Peri-Peri",
    description: "Hot & Spicy",
    spiceLevel: 3,
    tag: "Hot & Spicy",
    accentColor: "#DC2626",
    popular: true,
    image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "barbecue",
    name: "Barbecue",
    description: "Sweet & Spicy",
    spiceLevel: 1,
    tag: "Sweet & Spicy",
    accentColor: "#B45309",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "salted-oregano",
    name: "Salted Oregano",
    description: "Herby & Aromatic",
    spiceLevel: 0,
    tag: "Herby & Aromatic",
    accentColor: "#15803D",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "tangy-tomato",
    name: "Tangy Tomato",
    description: "Tomato Twist",
    spiceLevel: 1,
    tag: "Tomato Twist",
    accentColor: "#EF4444",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "lemon-pepper",
    name: "Lemon Pepper",
    description: "Lemony Pepper Punch",
    spiceLevel: 1,
    tag: "Lemony Pepper Punch",
    accentColor: "#EAB308",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mint-magic",
    name: "Mint Magic",
    description: "Minty Flavourful",
    spiceLevel: 0,
    tag: "Minty Flavourful",
    accentColor: "#059669",
    image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "achari-fusion",
    name: "Achari Fusion",
    description: "Pickled Spicy",
    spiceLevel: 2,
    tag: "Pickled Spicy",
    accentColor: "#D97706",
    popular: true,
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "turkish-chatkara",
    name: "Turkish Chatkara",
    description: "Tangy Fusion",
    spiceLevel: 2,
    tag: "Tangy Fusion",
    accentColor: "#9333EA",
    popular: true,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "spicy-angara",
    name: "Spicy Angara",
    description: "Extremely Spicy",
    spiceLevel: 3,
    tag: "Extremely Spicy",
    accentColor: "#991B1B",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
  },
];

export const FRY_SAUCES: FrySauce[] = [
  {
    id: "chipotle-style",
    name: "Chipotle Style",
    description: "Smoky Spicy Kick",
    accentColor: "#C2410C",
    spiceLevel: 2,
    popular: true,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "creamy-garlic",
    name: "Creamy Garlic",
    description: "Velvety Garlic Touch",
    accentColor: "#F59E0B",
    spiceLevel: 0,
    popular: true,
    image: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "mexican-ketchup",
    name: "Mexican Ketchup",
    description: "Hot Tomato Punch",
    accentColor: "#DC2626",
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1505253758473-96b3015f27eb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "smoky-barbecue",
    name: "Smoky Barbecue",
    description: "Smoky Sweet Heat",
    accentColor: "#78350F",
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "thousand-island",
    name: "Thousand Island",
    description: "Creamy Tangy Delight",
    accentColor: "#FB923C",
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "tandoori-mayo",
    name: "Tandoori Mayo",
    description: "Rich Tandoori Blend",
    accentColor: "#EA580C",
    spiceLevel: 1,
    popular: true,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "regular-mayo",
    name: "Regular Mayo",
    description: "Velvety Mayo Magic",
    accentColor: "#FEF08A",
    spiceLevel: 0,
    image: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "basil-green-sauce",
    name: "Basil Green Sauce",
    description: "Fresh Herb Fusion",
    accentColor: "#16A34A",
    spiceLevel: 1,
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "spicy-red-sauce",
    name: "Spicy Red Sauce",
    description: "Red Chilli Garlic Punch",
    accentColor: "#B91C1C",
    spiceLevel: 2,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=400&q=80",
  },
];

export const OTHER_MENU_ITEMS: MenuItem[] = [
  // SPECIALITY TOASTIES
  {
    id: "toastie-corn-supreme",
    category: "toasties",
    name: "Corn Supreme Toastie",
    price: 129,
    description: "Sweet Corn Blended With Jalapeno, Olive And Bell Pepper.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    spiceLevel: 1,
    prepTime: "6-8 min",
    badge: "Crowd Favorite",
    isPopular: true,
  },
  {
    id: "toastie-mush-garlic",
    category: "toasties",
    name: "Mush Garlic Toastie",
    price: 129,
    description: "Buttery Mushroom With Rich Garlic flavour.",
    image: "https://images.unsplash.com/photo-1628191010210-a59de33e5941?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    spiceLevel: 1,
    prepTime: "8 min",
    badge: "Savory & Rich",
    isPopular: false,
  },
  {
    id: "toastie-peri-paneer",
    category: "toasties",
    name: "Peri Paneer Toastie",
    price: 129,
    description: "Spicy Peri Paneer With Smoky Kick.",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    spiceLevel: 2,
    prepTime: "8 min",
    badge: "Bestseller 🔥",
    isPopular: true,
  },

  // FULLY LOADED FRIES
  {
    id: "fries-loaded-veggie",
    category: "fries-loaded",
    name: "Ultimate Veggie Fries",
    price: 149,
    description: "A Wild Mix Of Crispy Fries With Bold Sauces, Spicy Toppings & Fresh Veggies.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    spiceLevel: 1,
    prepTime: "6 min",
    badge: "Must-Try",
    isPopular: false,
  },
  {
    id: "fries-loaded-cheesy-masala",
    category: "fries-loaded",
    name: "Cheesy Masala Fries",
    price: 189,
    description: "Crispy Fries Tossed In Spicy Angara Seasoning With Melted Cheese, Bellpepper, Olive & Sauces.",
    image: cheesyMasalaImg,
    veg: true,
    spiceLevel: 2,
    prepTime: "7 min",
    badge: "Bestseller 🔥",
    isPopular: true,
  },
  {
    id: "fries-loaded-pizza",
    category: "fries-loaded",
    name: "Double Cheese Pizza Fries",
    price: 189,
    description: "Crispy Fries Loaded With Two Types Of Cheese & Pizza Perfection.",
    image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    spiceLevel: 1,
    prepTime: "7 min",
    badge: "Must-Try 🧀",
    isPopular: true,
  },

  // COLD COFFEE AND FRAPPE
  {
    id: "coffee-classic",
    category: "coffee",
    name: "Classic Cold Coffee",
    price: 99,
    description: "Rich Coffee Blended with Smooth Vanilla touch.",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    prepTime: "3 min",
    badge: "All-Time Best",
    isPopular: true,
  },
  {
    id: "coffee-mocha",
    category: "coffee",
    name: "Coffee Mocha Frappe",
    price: 129,
    description: "Smooth Coffee Infused with deep Chocolate flavour.",
    image: "https://images.unsplash.com/photo-1572442388796-11668ba67e53?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    prepTime: "4 min",
    badge: "Chocolate Hit",
    isPopular: false,
  },
  {
    id: "coffee-hazelnut",
    category: "coffee",
    name: "Coffee Hazelnut Frappe",
    price: 149,
    description: "Premium Coffee blended with smooth roasted Hazelnut flavour.",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fm=webp&fit=crop&w=360&q=75",
    veg: true,
    prepTime: "4 min",
    badge: "Bestseller ☕",
    isPopular: true,
  },
];

export const PREDEFINED_MOODS = [
  {
    id: "spicy",
    emoji: "🔥",
    title: "Need Spicy Thrill",
    desc: "Peri-Peri fries & Spicy Angara kick",
    color: "from-red-500 to-amber-600",
  },
  {
    id: "comfort",
    emoji: "🧀",
    title: "Cheesy Comfort",
    desc: "Double Cheese Pizza Fries & Corn Supreme Toastie",
    color: "from-amber-400 to-yellow-600",
  },
  {
    id: "tired",
    emoji: "⚡",
    title: "Tired & Need Energy",
    desc: "Coffee Mocha Frappe & crispy Regular fries",
    color: "from-yellow-500 to-amber-700",
  },
  {
    id: "fresh",
    emoji: "🌿",
    title: "Light & Tangy",
    desc: "Lemon Pepper zest & Corn Supreme Toastie",
    color: "from-lime-500 to-emerald-600",
  },
  {
    id: "party",
    emoji: "🎉",
    title: "Binge with Friends",
    desc: "Jumbo fries & Cheesy Masala Fries",
    color: "from-rose-500 to-red-700",
  },
];
