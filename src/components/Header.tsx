import React from "react";
import { Utensils, Instagram, Star, BookOpen, Sparkles } from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
  onOpenPhysicalMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  onOpenPhysicalMenu,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-yellow-400/95 backdrop-blur-md border-b-2 border-yellow-500 shadow-sm transition-all">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-3">
        {/* LOGO IN PNG FORM WITH SUBTLE HOVERING */}
        <div className="flex items-center gap-2">
          <div className="animate-subtle-hover transition-transform cursor-pointer">
            <img
              src="/assets/aistudio/diazi-logo.webp"
              alt="Dwazi French fries co. Logo"
              width={720}
              height={313}
              className="h-9 sm:h-11 aspect-[720/313] w-auto object-contain drop-shadow-sm"
              onClick={onMenuClick}
            />
          </div>
        </div>

        {/* BUTTONS: INSTAGRAM + GOOGLE REVIEWS + MENU BUTTON */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Instagram Button */}
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:opacity-95 text-white rounded-xl text-xs font-black shadow-xs transition active:scale-95"
            title="Follow Diazi on Instagram"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span className="hidden min-[480px]:inline">Instagram</span>
          </a>

          {/* Google Reviews Button */}
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 bg-white hover:bg-yellow-50 text-gray-800 border border-yellow-300 rounded-xl text-xs font-black shadow-xs transition active:scale-95"
            title="Read or Leave Google Reviews"
          >
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span className="hidden min-[560px]:inline">Reviews</span>
            <span className="text-[11px] font-extrabold text-red-600">4.9★</span>
          </a>

          {/* Physical Menu Card button */}
          <button
            onClick={onOpenPhysicalMenu}
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 bg-yellow-200 hover:bg-yellow-300 text-red-950 border border-yellow-400 rounded-xl text-xs font-black transition active:scale-95"
            title="View Original Menu Card"
          >
            <BookOpen className="w-3.5 h-3.5 text-red-700" />
            <span>Card</span>
          </button>

          {/* MAIN MENU BUTTON */}
          <button
            onClick={onMenuClick}
            className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs sm:text-sm font-black shadow-md transition active:scale-95 border-2 border-red-700 animate-pulse-subtle"
            title="Explore Menu & Build Combos"
          >
            <Utensils className="w-4 h-4" />
            <span>MENU</span>
          </button>
        </div>
      </div>
    </header>
  );
};
