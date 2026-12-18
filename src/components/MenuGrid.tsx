import React, { useState } from "react";
import { Plus, Flame, Clock, Sparkles, ChefHat, Check, Star } from "lucide-react";
import { MenuItem, FrySize, FRY_SIZES } from "../data/menuData";
import { MenuCategoryType } from "./CategoryTabs";
import { handleImgError } from "../utils/imageUtils";

interface MenuGridProps {
  items: MenuItem[];
  frySizes?: FrySize[];
  activeCategory: MenuCategoryType;
  onOpenFryBuilder: (config?: { sizeId?: string; flavourId?: string; sauceId?: string }) => void;
  onAddToSlip: (item: MenuItem, selectedOptions?: Record<string, string>) => void;
}

export const MenuGrid: React.FC<MenuGridProps> = ({
  items,
  frySizes = FRY_SIZES,
  activeCategory,
  onOpenFryBuilder,
  onAddToSlip,
}) => {
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [addedAnimationId, setAddedAnimationId] = useState<string | null>(null);

  const handleOpenCustomize = (item: MenuItem) => {
    if (!item.options || item.options.length === 0) {
      triggerAdd(item);
    } else {
      const defaults: Record<string, string> = {};
      item.options.forEach((opt) => {
        defaults[opt.name] = opt.choices[0].label;
      });
      setSelectedOptions(defaults);
      setCustomizingItem(item);
    }
  };

  const triggerAdd = (item: MenuItem, options?: Record<string, string>) => {
    onAddToSlip(item, options);
    setAddedAnimationId(item.id);
    setTimeout(() => setAddedAnimationId(null), 1000);
    setCustomizingItem(null);
  };

  const showFryBuilderBanner = activeCategory === "all" || activeCategory === "fries-custom";

  const loadedFries = items.filter((i) => i.category === "fries-loaded");
  const toasties = items.filter((i) => i.category === "toasties");
  const coffees = items.filter((i) => i.category === "coffee");

  return (
    <div id="menu-section" className="space-y-6 sm:space-y-8">
      {/* 1. MINIMAL STEP-BY-STEP FRIES BUILDER (ZERO IMAGES) */}
      {showFryBuilderBanner && (
        <section className="bg-[#FFFCF5] rounded-3xl border-2 border-[#D99B8D] p-4 sm:p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D99B8D]/40">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#FFF5DC] text-[#DC2626] rounded-full text-[10px] font-black uppercase tracking-wider mb-1 border border-[#D99B8D]/40">
                <span>🍟</span> Build Your Own Fries
              </div>
              <h3 className="text-lg sm:text-xl font-black text-[#38221D] leading-tight">
                Build Your Own Fries in 3 Steps (81+ Combinations)
              </h3>
              <p className="text-xs text-[#38221D]/80 font-semibold mt-0.5">
                Step 1: Pick Size → Step 2: 1 Free Flavour → Step 3: 2 Free Sauces
              </p>
            </div>

            <button
              onClick={() => onOpenFryBuilder()}
              className="px-5 py-2.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-xl font-black text-xs sm:text-sm shadow-xs transition active:scale-95 flex items-center justify-center gap-2 border border-[#B91C1C] cursor-pointer flex-shrink-0"
            >
              <span>Start 3-Step Builder</span>
              <Sparkles className="w-3.5 h-3.5 text-[#F3C64E]" />
            </button>
          </div>

          {/* Minimal Size Pickers (Clean tactile chips without images) */}
          <div className="mt-3">
            <span className="text-[11px] font-bold text-[#38221D]/60 uppercase tracking-wider block mb-2">
              Select Size to Begin:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {frySizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => onOpenFryBuilder({ sizeId: size.id })}
                  className="p-3 bg-[#FFF5DC] hover:bg-[#FFFCF5] rounded-2xl border border-[#D99B8D] hover:border-[#DC2626] transition text-left flex items-center justify-between group active:scale-95 cursor-pointer shadow-2xs"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-black text-[#38221D] group-hover:text-[#DC2626] transition">
                        {size.name}
                      </span>
                      <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded bg-[#F3C64E] text-[#38221D]">
                        {size.tagline}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#38221D]/60 font-medium">
                      {size.serves}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-black text-[#DC2626] block">₹{size.price}</span>
                    <span className="text-[10px] font-bold text-[#C83C27] group-hover:text-[#DC2626] transition">
                      Customize →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. SPECIALITY TOASTIES SECTION */}
      {(activeCategory === "all" || activeCategory === "toasties") && toasties.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🥪</span>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-[#38221D] leading-tight">
                  SPECIALITY TOASTIES
                </h3>
                <p className="text-xs text-[#38221D]/80 font-semibold">
                  Golden grilled speciality toasties with rich flavours &amp; smoky spices
                </p>
              </div>
            </div>
            <span className="text-xs font-black bg-[#F3C64E] text-[#38221D] px-2.5 py-1 rounded-full border border-[#F3C64E]">
              {toasties.length} items
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {toasties.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={() => handleOpenCustomize(item)}
                isAdded={addedAnimationId === item.id}
              />
            ))}
          </div>
        </section>
      )}

      {/* 3. FULLY LOADED FRIES SECTION */}
      {(activeCategory === "all" || activeCategory === "fries-loaded") && loadedFries.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">🧀</span>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-[#38221D] leading-tight">
                  FULLY LOADED FRIES
                </h3>
                <p className="text-xs text-[#38221D]/80 font-semibold">
                  Smothered in golden melted cheeses, bold sauces &amp; fresh toppings
                </p>
              </div>
            </div>
            <span className="text-xs font-black bg-[#F3C64E] text-[#38221D] px-2.5 py-1 rounded-full border border-[#F3C64E]">
              {loadedFries.length} items
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {loadedFries.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={() => handleOpenCustomize(item)}
                isAdded={addedAnimationId === item.id}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. COLD COFFEE AND FRAPPE SECTION */}
      {(activeCategory === "all" || activeCategory === "coffee") && coffees.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="text-xl">☕</span>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-[#38221D] leading-tight">
                  COLD COFFEE AND FRAPPE
                </h3>
                <p className="text-xs text-[#38221D]/80 font-semibold">
                  Thick dark-roast blends, roasted hazelnuts & chocolate mocha chills
                </p>
              </div>
            </div>
            <span className="text-xs font-black bg-[#F3C64E] text-[#38221D] px-2.5 py-1 rounded-full border border-[#F3C64E]">
              {coffees.length} items
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {coffees.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={() => handleOpenCustomize(item)}
                isAdded={addedAnimationId === item.id}
              />
            ))}
          </div>
        </section>
      )}

      {/* Item Customization Modal */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#FFFCF5] rounded-2xl max-w-sm w-full p-4 border-2 border-[#D99B8D] shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-black text-base text-[#38221D]">{customizingItem.name}</h3>
              <span className="text-xs font-bold text-[#DC2626]">₹{customizingItem.price}</span>
            </div>

            {customizingItem.options?.map((optGroup) => (
              <div key={optGroup.name} className="mb-3">
                <label className="block text-xs font-bold text-[#38221D] mb-1">
                  {optGroup.name}:
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {optGroup.choices.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() =>
                        setSelectedOptions({ ...selectedOptions, [optGroup.name]: c.label })
                      }
                      className={`p-2 text-xs font-bold rounded-xl border text-center transition cursor-pointer ${
                        selectedOptions[optGroup.name] === c.label
                          ? "bg-[#DC2626] text-white border-[#B91C1C] shadow-xs"
                          : "bg-[#FFF5DC] text-[#38221D] border-[#D99B8D] hover:bg-[#FFFCF5]"
                      }`}
                    >
                      <div>{c.label}</div>
                      {c.price > 0 && <div className="text-[10px] opacity-80">+₹{c.price}</div>}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-2 mt-4 pt-2 border-t border-[#D99B8D]/40">
              <button
                onClick={() => setCustomizingItem(null)}
                className="flex-1 py-2 bg-[#FFF5DC] hover:bg-[#FFF5DC]/80 text-[#38221D] font-bold rounded-xl text-xs border border-[#D99B8D] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => triggerAdd(customizingItem, selectedOptions)}
                className="flex-1 py-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black rounded-xl text-xs flex items-center justify-center gap-1 shadow cursor-pointer border border-[#B91C1C]"
              >
                Add to Counter Slip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface MenuItemCardProps {
  item: MenuItem;
  onAdd: () => void;
  isAdded: boolean;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onAdd, isAdded }) => {
  return (
    <div className="menu-card-item bg-[#FFFCF5] rounded-2xl p-3 border border-[#D99B8D] shadow-xs hover:shadow-md hover:border-[#DC2626]/60 transition-all flex flex-col justify-between group">
      <div>
        <div className="relative w-full h-36 rounded-xl overflow-hidden mb-2.5 bg-[#FFF5DC] border border-[#D99B8D]/40">
          <img
            src={item.image}
            alt={item.name}
            width={360}
            height={240}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            loading="lazy"
            decoding="async"
            onError={(e) => handleImgError(e, item.category)}
          />

          {item.isPopular ? (
            <span className="absolute top-2 left-2 bg-[#F3C64E] text-[#38221D] text-[10px] font-black px-2 py-0.5 rounded-lg shadow-xs border border-[#DC2626]/25 inline-flex items-center gap-1">
              <Star className="w-2.5 h-2.5 fill-[#DC2626] text-[#DC2626]" />
              <span>Best Seller</span>
            </span>
          ) : item.badge ? (
            <span className="absolute top-2 left-2 bg-[#DC2626] text-white text-[10px] font-black px-2 py-0.5 rounded-lg shadow-xs">
              {item.badge}
            </span>
          ) : null}

          <div className="absolute top-2 right-2 w-5 h-5 bg-white/95 rounded-md flex items-center justify-center border border-green-600 shadow-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-green-600" />
          </div>

          {item.prepTime && (
            <div className="absolute bottom-2 left-2 bg-[#38221D]/85 backdrop-blur-xs text-[#F3C64E] text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
              <Clock className="w-2.5 h-2.5" />
              <span>{item.prepTime}</span>
            </div>
          )}
        </div>

        <div className="flex items-start justify-between gap-1 mb-1">
          <h4 className="text-sm font-black text-[#38221D] leading-snug group-hover:text-[#DC2626] transition">
            {item.name}
          </h4>
          {item.spiceLevel !== undefined && item.spiceLevel > 0 && (
            <div className="flex items-center text-[#C83C27] flex-shrink-0" title={`Spice Level: ${item.spiceLevel}`}>
              {Array.from({ length: item.spiceLevel }).map((_, i) => (
                <Flame key={i} className="w-3 h-3 fill-[#C83C27]" />
              ))}
            </div>
          )}
        </div>

        <p className="text-[11px] text-[#38221D]/70 font-medium line-clamp-2 leading-relaxed mb-3">
          {item.description}
        </p>
      </div>

      <div className="pt-2 border-t border-[#D99B8D]/30 flex items-center justify-between">
        <div>
          <span className="text-[10px] text-[#38221D]/50 font-bold uppercase block leading-none">Price</span>
          <span className="text-base font-black text-[#DC2626] leading-tight">₹{item.price}</span>
        </div>

        <button
          onClick={onAdd}
          className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1 transition active:scale-95 shadow-xs cursor-pointer ${
            isAdded
              ? "bg-emerald-700 text-white"
              : "bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-[#B91C1C]"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added to Slip!</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>ADD</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
