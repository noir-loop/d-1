import React from "react";
import { Search, Leaf } from "lucide-react";

export type MenuCategoryType = "all" | "fries-custom" | "toasties" | "fries-loaded" | "coffee";

interface CategoryTabsProps {
  activeCategory: MenuCategoryType;
  onSelectCategory: (cat: MenuCategoryType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  vegOnly: boolean;
  onToggleVegOnly: () => void;
  loadedFriesCount: number;
  toastiesCount: number;
  coffeeCount: number;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  vegOnly,
  onToggleVegOnly,
  loadedFriesCount,
  toastiesCount,
  coffeeCount,
}) => {
  const categories = [
    { id: "all", label: "All Items", icon: "🍽️", count: loadedFriesCount + toastiesCount + coffeeCount + 3 },
    { id: "fries-custom", label: "Build Your Own Fries", icon: "🍟", badge: "81+ Combos" },
    { id: "toasties", label: "Speciality Toasties", icon: "🥪", count: toastiesCount },
    { id: "fries-loaded", label: "Fully Loaded Fries", icon: "🧀", count: loadedFriesCount },
    { id: "coffee", label: "Cold Coffee & Frappe", icon: "☕", count: coffeeCount },
  ];

  return (
    <div className="w-full space-y-2.5">
      {/* Search Bar & Veg Filter */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#38221D]/50 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search fries, flavours, sauces, toasties, coffee..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-[#FFFCF5] text-[#38221D] text-xs font-medium rounded-xl border border-[#D99B8D]/70 focus:border-[#DC2626] focus:outline-none focus:ring-1 focus:ring-[#DC2626] shadow-2xs transition placeholder:text-[#38221D]/40"
          />
        </div>

        <button
          onClick={onToggleVegOnly}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
            vegOnly
              ? "bg-emerald-700 text-white border-emerald-800 shadow-2xs"
              : "bg-[#FFFCF5] text-emerald-800 border-[#D99B8D]/70 hover:bg-[#FFF5DC]"
          }`}
          title="Filter 100% Pure Veg Menu"
        >
          <Leaf className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span className="hidden sm:inline">100% Veg</span>
        </button>
      </div>

      {/* Scrollable Category Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id as MenuCategoryType)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex-shrink-0 border touch-manipulation active:scale-95 ${
                isActive
                  ? "bg-[#DC2626] text-white border-[#B91C1C] shadow-2xs"
                  : "bg-[#FFFCF5] text-[#38221D] border-[#D99B8D]/70 hover:bg-[#FFF5DC] hover:border-[#DC2626]/60"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
              {cat.badge && (
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-extrabold ${
                  isActive ? "bg-[#F3C64E] text-[#38221D]" : "bg-[#FFF5DC] text-[#DC2626] border border-[#D99B8D]/50"
                }`}>
                  {cat.badge}
                </span>
              )}
              {cat.count !== undefined && !cat.badge && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                  isActive ? "bg-[#B91C1C] text-[#FFF5DC]" : "bg-[#FFF5DC] text-[#38221D]/70"
                }`}>
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
