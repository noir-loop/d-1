import React from "react";
import { StoreHoursConfig } from "../types/adminTypes";
import { OTHER_MENU_ITEMS, MenuItem } from "../data/menuData";
import { handleImgError } from "../utils/imageUtils";

interface StitchLinkHubHeroProps {
  onExploreMenu: () => void;
  onOpenPhysicalMenu: () => void;
  onOpenSpecialty: (specialtyName: string) => void;
  onOpenOutlets?: () => void;
  storeHours?: StoreHoursConfig;
  menuItems?: MenuItem[];
}

export const StitchLinkHubHero: React.FC<StitchLinkHubHeroProps> = ({
  onExploreMenu,
  onOpenPhysicalMenu,
  onOpenSpecialty,
  onOpenOutlets,
  storeHours,
  menuItems = OTHER_MENU_ITEMS,
}) => {
  const displayHours = storeHours?.defaultHoursText || "11:00 AM – 11:00 PM";

  // Curated showcase items from the official menu for the horizontal swipeable carousel
  const showcaseItems = [
    menuItems.find((i) => i.id === "fries-loaded-cheesy-masala"),
    menuItems.find((i) => i.id === "fries-loaded-pizza"),
    menuItems.find((i) => i.id === "fries-loaded-veggie"),
    menuItems.find((i) => i.id === "toastie-peri-paneer"),
    menuItems.find((i) => i.id === "toastie-corn-supreme"),
    menuItems.find((i) => i.id === "toastie-mush-garlic"),
    menuItems.find((i) => i.id === "coffee-hazelnut"),
    menuItems.find((i) => i.id === "coffee-mocha"),
    menuItems.find((i) => i.id === "coffee-classic"),
  ].filter(Boolean);

  return (
    <div className="w-full max-w-md sm:max-w-lg mx-auto flex flex-col items-center">
      {/* 1. HERO SECTION: Brand Logo as the True Hero */}
      <section className="w-full flex flex-col items-center text-center pt-3 sm:pt-5 pb-3">
        {/* Prominent Dwazi Logo with generous breathing space & locked aspect ratio */}
        <div
          onClick={onExploreMenu}
          className="relative cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-95 touch-manipulation flex flex-col items-center"
          title="Dwazi French Fries Co. - Tap to explore menu"
        >
          <img
            alt="Dwazi French fries co."
            width={720}
            height={313}
            className="w-64 sm:w-80 aspect-[720/313] h-auto object-contain anim-logo-hover filter drop-shadow-[0_4px_16px_rgba(220,38,38,0.08)]"
            decoding="sync"
            loading="eager"
            fetchPriority="high"
            src="/assets/aistudio/diazi-logo.webp"
          />
        </div>

        {/* Beautiful 3D Fries Mascot below Logo with locked dimensions */}
        <div className="relative mt-3 mb-2 flex items-center justify-center">
          <div
            onClick={onExploreMenu}
            className="relative cursor-pointer mascot-float hover:scale-105 active:scale-95 transition-transform duration-300 touch-manipulation group"
            title="Chef Spud - Tap to explore menu"
          >
            <img
              alt="Dwazi 3D Potato Chef Mascot"
              width={280}
              height={266}
              className="w-28 sm:w-32 aspect-[280/266] h-auto object-contain filter drop-shadow-[0_8px_20px_rgba(56,34,29,0.12)] transition-transform duration-300 group-hover:rotate-1"
              decoding="async"
              loading="eager"
              fetchPriority="high"
              src="/assets/aistudio/diazi-mascot.webp"
            />
          </div>
        </div>

        {/* Small, Elegant Opening Hours Status Indicator */}
        <div className="inline-flex items-center gap-2 mt-2 px-3.5 py-1.5 rounded-full glass-cream-card shadow-2xs text-[11px] text-[#38221D] font-medium border border-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C83C27]" />
          <span>Open Daily</span>
          <span className="text-[#D99B8D]">·</span>
          <span className="font-semibold text-[#DC2626]">{displayHours}</span>
        </div>
      </section>

      {/* 2. PRIMARY ACTIONS: Two Visually Distinct Cards */}
      <section className="w-full space-y-2.5 my-4 px-1">
        {/* Primary Action 1: Explore Menu (Deep Dwazi Red #DC2626) */}
        <button
          onClick={onExploreMenu}
          onMouseEnter={() => { void import("./MenuView"); }}
          onTouchStart={() => { void import("./MenuView"); }}
          className="group relative flex items-center justify-between w-full p-4 sm:p-4.5 rounded-2xl glass-red-card text-white cursor-pointer text-left touch-manipulation"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full glass-badge-icon text-[#38221D] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="font-bold text-sm sm:text-base tracking-wide text-white leading-tight">
                Explore Our Menu
              </span>
              <span className="text-xs text-[#FFF5DC]/95 truncate font-medium mt-0.5">
                Discover your next favourite.
              </span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full glass-badge-icon text-[#DC2626] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </button>

        {/* Primary Action 2: Google Review (Clean Warm White Card #FFFCF5) */}
        <a
          href="https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between w-full p-4 sm:p-4.5 rounded-2xl glass-cream-card text-[#38221D] cursor-pointer text-left touch-manipulation"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full glass-badge-icon flex items-center justify-center shrink-0 border border-white/75">
              {/* Authentic Google 4-Color 'G' Logo */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="font-bold text-sm sm:text-base text-[#38221D] leading-tight">
                Enjoyed your fries?
              </span>
              <span className="text-xs text-[#38221D]/80 font-medium mt-0.5">
                Share your experience with us.
              </span>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full glass-badge-icon text-[#38221D] flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#DC2626] group-hover:text-white group-hover:translate-x-[3px]">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </div>
        </a>
      </section>

      {/* 3. SECONDARY ACTIONS: Instagram (Strong Red), Locations (Mustard Yellow), WhatsApp (Strong Red) */}
      <section className="w-full grid grid-cols-3 gap-2.5 sm:gap-3 px-1 mb-6">
        {/* Instagram - Strong Red */}
        <a
          href="https://www.instagram.com/diazifries/"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col items-center justify-center gap-1.5 py-3 px-2 sm:py-3.5 rounded-2xl glass-red-card text-white cursor-pointer"
          title="Follow @diazifries on Instagram"
        >
          <div className="w-9 h-9 rounded-full glass-badge-icon text-[#DC2626] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-xs sm:text-[13px] font-black text-white tracking-wide whitespace-nowrap leading-tight">
              Instagram
            </span>
            <span className="text-[10px] text-white/90 font-medium tracking-tight leading-none mt-0.5">
              @diazifries
            </span>
          </div>
        </a>

        {/* Our Locations - Mustard Yellow */}
        {onOpenOutlets ? (
          <button
            onClick={onOpenOutlets}
            className="group relative flex flex-col items-center justify-center gap-1.5 py-3 px-2 sm:py-3.5 rounded-2xl glass-yellow-card text-[#38221D] cursor-pointer"
            title="View Our Outlets & Locations"
          >
            <div className="w-9 h-9 rounded-full bg-[#38221D] text-[#F3C64E] flex items-center justify-center shadow-xs group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300" style={{boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.75)'}}>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-xs sm:text-[13px] font-black text-[#38221D] tracking-wide whitespace-nowrap leading-tight">
                Locations
              </span>
              <span className="text-[10px] text-[#38221D]/85 font-bold tracking-tight leading-none mt-0.5">
                Find Stores
              </span>
            </div>
          </button>
        ) : null}

        {/* WhatsApp Contact - Strong Red */}
        <a
          href="https://wa.me/?text=Hi%20Dwazi%20French%20Fries%20Co.,%20I%20have%20an%20inquiry%20regarding%20the%20menu"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col items-center justify-center gap-1.5 py-3 px-2 sm:py-3.5 rounded-2xl glass-red-card text-white cursor-pointer"
          title="Chat with Dwazi on WhatsApp"
        >
          <div className="w-9 h-9 rounded-full glass-badge-icon text-[#DC2626] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.301-.15-1.78-.877-2.056-.977-.276-.1-.477-.15-.678.15-.2.301-.778.977-.954 1.178-.175.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.896-.798-1.501-1.784-1.677-2.085-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.151-.176.201-.301.302-.502.1-.2.05-.376-.025-.526-.075-.15-.678-1.632-.929-2.236-.244-.588-.493-.509-.678-.518-.176-.009-.377-.009-.578-.009-.2 0-.527.075-.803.376s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.201 2.124 3.244 5.146 4.55.719.311 1.281.497 1.719.636.723.23 1.38.197 1.9.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.125-.276-.201-.577-.351zM12.004 21.996h-.002c-1.784 0-3.535-.48-5.066-1.388l-.363-.216-3.766.988 1.005-3.67-.236-.376A9.954 9.954 0 0 1 2.043 12c0-5.502 4.475-9.978 9.978-9.978 2.666 0 5.172 1.038 7.058 2.923a9.932 9.932 0 0 1 2.921 7.057c0 5.503-4.475 9.994-9.996 9.994z" />
            </svg>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-xs sm:text-[13px] font-black text-white tracking-wide whitespace-nowrap leading-tight">
              WhatsApp
            </span>
            <span className="text-[10px] text-white/90 font-medium tracking-tight leading-none mt-0.5">
              Order / Chat
            </span>
          </div>
        </a>
      </section>

      {/* 4. PRODUCT SHOWCASE: Horizontal Swipeable Showcase */}
      <section className="w-full pt-1 mb-2">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <div>
            <h3 className="font-headline font-bold text-xs sm:text-sm text-[#38221D] tracking-tight">
              Featured Signatures
            </h3>
            <p className="text-[10px] text-[#38221D]/70 font-medium">
              Handcrafted &amp; freshly tossed
            </p>
          </div>
          <button
            onClick={onExploreMenu}
            className="text-[11px] font-bold text-[#DC2626] hover:text-[#B91C1C] transition-colors flex items-center gap-0.5 cursor-pointer"
          >
            <span>Full Menu</span>
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Swipeable Carousel */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 pt-0.5 -mx-4 px-4 sm:mx-0 sm:px-0">
          {showcaseItems.map((item) => {
            if (!item) return null;
            const isMustTry =
              !item.isPopular &&
              (item.badge?.includes("Must-Try") ||
                item.badge?.includes("Must Try") ||
                item.id === "fries-loaded-pizza");

            return (
              <div
                key={item.id}
                onClick={() => onOpenSpecialty(item.id)}
                className="w-38 sm:w-42 shrink-0 glass-cream-card rounded-2xl p-2 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full h-24 sm:h-26 rounded-xl overflow-hidden bg-[#FFF5DC] mb-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      width={168}
                      height={104}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      onError={(e) => handleImgError(e, item.category)}
                    />
                    {item.isPopular ? (
                      <span className="absolute top-1.5 left-1.5 bg-[#F3C64E] text-[#38221D] text-[8px] font-black px-1.5 py-0.5 rounded shadow-2xs border border-[#DC2626]/20">
                        ★ BEST SELLER
                      </span>
                    ) : isMustTry ? (
                      <span className="absolute top-1.5 left-1.5 bg-[#DC2626] text-white text-[8px] font-bold px-1.5 py-0.5 rounded shadow-2xs">
                        MUST TRY
                      </span>
                    ) : null}
                  </div>
                  <h4 className="font-bold text-xs text-[#38221D] group-hover:text-[#DC2626] transition-colors line-clamp-1 leading-snug">
                    {item.name}
                  </h4>
                </div>

                <div className="flex items-center justify-between mt-1.5 pt-1.5 border-t border-[#D99B8D]/30">
                  <span className="text-xs font-black text-[#DC2626]">
                    ₹{item.price}
                  </span>
                  <span className="text-[10px] font-bold text-[#C83C27] group-hover:translate-x-[3px] transition-transform">
                    Order →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
