import React from "react";
import { ArrowLeft, Receipt, BookOpen } from "lucide-react";
import { CategoryTabs, MenuCategoryType } from "./CategoryTabs";
import { MenuGrid } from "./MenuGrid";
import { MenuItem, FrySize } from "../data/menuData";

interface MenuViewProps {
  onBackToHub: () => void;
  activeCategory: MenuCategoryType;
  onSelectCategory: (category: MenuCategoryType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  vegOnly: boolean;
  onToggleVegOnly: () => void;
  filteredMenuItems: MenuItem[];
  frySizes?: FrySize[];
  onOpenFryBuilder: (config?: { sizeId?: string; flavourId?: string; sauceId?: string }) => void;
  onAddToSlip: (item: MenuItem, selectedOptions?: Record<string, string>) => void;
  onOpenMascotChat: () => void;
  onOpenPhysicalMenu: () => void;
  onOpenSlip: () => void;
  slipTotalCount: number;
  slipTotalAmount: number;
}

export const MenuView: React.FC<MenuViewProps> = ({
  onBackToHub,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  vegOnly,
  onToggleVegOnly,
  filteredMenuItems,
  frySizes,
  onOpenFryBuilder,
  onAddToSlip,
  onOpenMascotChat,
  onOpenPhysicalMenu,
  onOpenSlip,
  slipTotalCount,
  slipTotalAmount,
}) => {
  return (
    <div className="w-full flex flex-col items-center animate-fadeIn">
      {/* Top Menu Kiosk Navigation Bar - Minimalist Style */}
      <header className="sticky top-0 z-40 w-full bg-[#FFFCF5]/98 backdrop-blur-md border-b border-[#D99B8D]/60 shadow-2xs py-2 px-3 sm:px-6 will-change-transform transform-gpu">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          {/* Back to Hub */}
          <button
            onClick={onBackToHub}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFF5DC] hover:bg-[#FFFCF5] text-[#38221D] font-bold text-xs rounded-xl border border-[#D99B8D]/60 transition active:scale-95 cursor-pointer touch-manipulation"
            title="Back to Landing Page"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#38221D]" />
            <span className="hidden min-[380px]:inline">Back</span>
          </button>

          {/* Brand Logo in WebP form */}
          <div className="flex items-center gap-2 cursor-pointer touch-manipulation" onClick={onBackToHub}>
            <img
              src="/assets/aistudio/diazi-logo.webp"
              alt="Dwazi French fries co."
              width={720}
              height={313}
              className="h-8 sm:h-9 aspect-[720/313] w-auto object-contain"
              decoding="async"
            />
          </div>

          {/* Action buttons: Menu Card & Counter Slip */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenPhysicalMenu}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 bg-[#FFF5DC] hover:bg-[#FFFCF5] text-[#38221D] font-bold text-xs rounded-xl border border-[#D99B8D]/60 transition cursor-pointer"
              title="View Original Menu Card"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#DC2626]" />
              <span>Card</span>
            </button>

            {/* Counter Slip Button - Displays Total Items Selected */}
            <button
              onClick={onOpenSlip}
              className="relative flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold rounded-xl shadow-2xs transition active:scale-95 border border-[#B91C1C] cursor-pointer"
              title="View Counter Order Slip"
            >
              <Receipt className="w-3.5 h-3.5 text-[#F3C64E] shrink-0" />
              <span className="font-extrabold tracking-tight">Slip</span>
              <span className="px-2 py-0.5 rounded-full bg-[#F3C64E] text-[#38221D] text-[10px] sm:text-[11px] font-black tabular-nums">
                {slipTotalCount} {slipTotalCount === 1 ? "item" : "items"}
              </span>
              {slipTotalAmount > 0 && (
                <span className="hidden min-[480px]:inline text-[11px] font-bold text-white/95">
                  • ₹{slipTotalAmount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Category Tabs & Quick Search */}
      <div className="w-full max-w-4xl px-3 sm:px-6 pt-3 pb-1">
        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={onSelectCategory}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          vegOnly={vegOnly}
          onToggleVegOnly={onToggleVegOnly}
          loadedFriesCount={filteredMenuItems.filter((i) => i.category === "fries-loaded").length}
          toastiesCount={filteredMenuItems.filter((i) => i.category === "toasties").length}
          coffeeCount={filteredMenuItems.filter((i) => i.category === "coffee").length}
        />
      </div>

      {/* Menu Body Content (Minimal & Uncluttered) */}
      <div className="w-full max-w-4xl px-3 sm:px-6 mt-3 pb-32">
        <MenuGrid
          items={filteredMenuItems}
          frySizes={frySizes}
          activeCategory={activeCategory}
          onOpenFryBuilder={onOpenFryBuilder}
          onAddToSlip={onAddToSlip}
        />
      </div>
    </div>
  );
};
