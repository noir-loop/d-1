import React, { useState } from "react";
import { Sparkles, MessageSquare, ArrowRight } from "lucide-react";
import { PREDEFINED_MOODS, FRY_SIZES, FRY_FLAVOURS, FRY_SAUCES, OTHER_MENU_ITEMS, MenuItem } from "../data/menuData";

interface MascotBarProps {
  onOpenChat: () => void;
  onOpenFryBuilderWithConfig?: (config: { sizeId?: string; flavourId?: string; sauceId?: string }) => void;
  onAddToSlip?: (item: MenuItem) => void;
}

export const MascotBar: React.FC<MascotBarProps> = ({
  onOpenChat,
  onOpenFryBuilderWithConfig,
  onAddToSlip,
}) => {
  const [selectedMood, setSelectedMood] = useState<string | null>("spicy");
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);
  const [suggestion, setSuggestion] = useState<any>({
    mood: "spicy",
    title: "Chef's Fiery Peri-Peri Rush! 🔥",
    message: "Fries make life better! If you're craving bold spice, rustle up our Jumbo Peri-Peri Fries with hot Tandoori Mayo dip and an ice-cold Classic Cold Coffee to order at the counter!",
    customFry: {
      sizeId: "jumbo",
      flavourId: "peri-peri",
      sauceId: "tandoori-mayo",
      summary: "Jumbo Fries + Peri-Peri + Tandoori Mayo",
      price: 149,
    },
    sideItemName: "Classic Cold Coffee",
  });

  const handleSelectMood = async (moodId: string) => {
    setSelectedMood(moodId);
    setLoadingSuggestion(true);

    try {
      const response = await fetch("/api/mascot/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mood: moodId }),
      });

      if (response.ok) {
        const data = await response.json();
        const fryBuild = data.customFryBuild;
        const primarySauceName = Array.isArray(fryBuild?.sauces) ? fryBuild.sauces[0] : fryBuild?.sauce;
        let sizeObj = FRY_SIZES.find((s) => s.name.toLowerCase() === fryBuild?.size?.toLowerCase()) || FRY_SIZES[1];
        let flavourObj = FRY_FLAVOURS.find((f) => f.name.toLowerCase() === fryBuild?.flavour?.toLowerCase()) || FRY_FLAVOURS[0];
        let sauceObj = FRY_SAUCES.find((s) => s.name.toLowerCase() === primarySauceName?.toLowerCase()) || FRY_SAUCES[5];

        setSuggestion({
          mood: moodId,
          title: `Chef's Pick: ${data.recommendedItems?.[0] || "Custom Pick"}!`,
          message: data.message,
          customFry: {
            sizeId: sizeObj.id,
            flavourId: flavourObj.id,
            sauceId: sauceObj.id,
            summary: `${sizeObj.name} Fries + ${flavourObj.name} + ${sauceObj.name}`,
            price: sizeObj.price,
          },
          sideItemName: data.recommendedItems?.[1] || "Classic Cold Coffee",
        });
      }
    } catch (e) {
      console.warn("Using offline mood suggestion", e);
    } finally {
      setLoadingSuggestion(false);
    }
  };

  const handleCustomizeSuggestedFries = () => {
    if (suggestion?.customFry && onOpenFryBuilderWithConfig) {
      onOpenFryBuilderWithConfig({
        sizeId: suggestion.customFry.sizeId,
        flavourId: suggestion.customFry.flavourId,
        sauceId: suggestion.customFry.sauceId,
      });
    }
  };

  const handleAddSideItem = () => {
    if (suggestion?.sideItemName && onAddToSlip) {
      const found = OTHER_MENU_ITEMS.find(
        (m) => m.name.toLowerCase() === suggestion.sideItemName.toLowerCase()
      );
      if (found) {
        onAddToSlip(found);
      }
    }
  };

  return (
    <section className="bg-[#FFFCF5] p-3 sm:p-5 rounded-3xl border-2 border-[#D99B8D] shadow-sm mb-5">
      {/* Chef Spud Mascot Header */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          {/* Chef Mascot Avatar Image */}
          <div className="relative w-14 h-16 sm:w-16 sm:h-18 flex items-center justify-center flex-shrink-0 animate-potato-wobble">
            <img
              src="/assets/aistudio/diazi-mascot.webp"
              alt="Potato Chef Mascot"
              width={280}
              height={266}
              className="w-full h-full object-contain filter drop-shadow-md"
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm sm:text-base font-black text-[#38221D] leading-tight">
                Chef Spud • Potato Chef & Fry Sommelier
              </h2>
              <span className="bg-[#F3C64E] text-[#38221D] text-[10px] font-black px-1.5 py-0.5 rounded-full uppercase">
                AI Mascot
              </span>
            </div>
            <p className="text-xs text-[#38221D]/80 font-semibold leading-tight">
              "Fries Make Life Better ♡" — Select your mood or ask Chef Spud for tailored combo ideas!
            </p>
          </div>
        </div>

        {/* Chat Button */}
        <button
          onClick={onOpenChat}
          className="flex items-center gap-1 px-3 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-xl text-xs font-black shadow transition active:scale-95 flex-shrink-0 border border-[#B91C1C] cursor-pointer"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Ask</span> Chef Spud
        </button>
      </div>

      {/* Mood Buttons Pill Carousel */}
      <div className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
        {PREDEFINED_MOODS.map((m) => {
          const isSelected = selectedMood === m.id;
          return (
            <button
              key={m.id}
              onClick={() => handleSelectMood(m.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 border cursor-pointer ${
                isSelected
                  ? "bg-[#DC2626] text-white border-[#B91C1C] shadow-md scale-102 ring-2 ring-[#DC2626]/30"
                  : "bg-[#FFF5DC] text-[#38221D] border-[#D99B8D]/80 hover:bg-[#FFFCF5] hover:border-[#DC2626]"
              }`}
            >
              <span className="text-sm">{m.emoji}</span>
              <span>{m.title}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Recommendation Box */}
      {suggestion && (
        <div className="mt-3 bg-[#FFF5DC] rounded-2xl p-3 sm:p-4 border border-[#D99B8D] shadow-xs transition-all">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-black text-[#DC2626] uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F3C64E]" />
                  Chef Spud's Recommendation
                </span>
                <span className="text-[11px] bg-[#F3C64E] text-[#38221D] font-bold px-2 py-0.5 rounded-full border border-[#F3C64E]">
                  {suggestion.title}
                </span>
              </div>
              <p className="text-xs text-[#38221D] font-medium leading-relaxed">
                {suggestion.message}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap sm:flex-nowrap gap-2 items-center flex-shrink-0">
              {suggestion.customFry && (
                <button
                  onClick={handleCustomizeSuggestedFries}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#F3C64E] hover:bg-[#eab308] text-[#38221D] rounded-xl text-xs font-black shadow-xs border border-[#F3C64E] transition active:scale-95 cursor-pointer"
                >
                  <span>🍟 Build {suggestion.customFry.summary?.split("+")[0] || "Fries"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {suggestion.sideItemName && (
                <button
                  onClick={handleAddSideItem}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3 py-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-xl text-xs font-bold shadow-xs transition active:scale-95 border border-[#B91C1C] cursor-pointer"
                  title={`Add ${suggestion.sideItemName} to slip`}
                >
                  <span>+ Slip {suggestion.sideItemName}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
