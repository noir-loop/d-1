import React, { useState, useEffect, lazy, Suspense } from "react";
import { MotionBackground } from "./components/MotionBackground";
import { StitchLinkHubHero } from "./components/StitchLinkHubHero";
import { CowboyPotatoAssistant } from "./components/CowboyPotatoAssistant";
import { MenuCategoryType } from "./components/CategoryTabs";
import { CartItem, CustomFryOrder, MenuItem } from "./data/menuData";
import { Receipt, BookOpen, Lock, QrCode } from "lucide-react";

const MenuView = lazy(() => import("./components/MenuView").then((m) => ({ default: m.MenuView })));
const MascotChatModal = lazy(() => import("./components/MascotChatModal").then((m) => ({ default: m.MascotChatModal })));
const FriesCustomizerModal = lazy(() => import("./components/FriesCustomizerModal").then((m) => ({ default: m.FriesCustomizerModal })));
const CounterOrderSlipDrawer = lazy(() => import("./components/CounterOrderSlipDrawer").then((m) => ({ default: m.CounterOrderSlipDrawer })));
const PhysicalMenuModal = lazy(() => import("./components/PhysicalMenuModal").then((m) => ({ default: m.PhysicalMenuModal })));
const OutletsModal = lazy(() => import("./components/OutletsModal").then((m) => ({ default: m.OutletsModal })));
const AdminPanelModal = lazy(() => import("./components/AdminPanelModal").then((m) => ({ default: m.AdminPanelModal })));
const OrderPlacedOverlay = lazy(() => import("./components/OrderPlacedOverlay").then((m) => ({ default: m.OrderPlacedOverlay })));
import {
  getStoredMenuItems,
  saveStoredMenuItems,
  getStoredFrySizes,
  saveStoredFrySizes,
  getStoredFryFlavours,
  saveStoredFryFlavours,
  getStoredFrySauces,
  saveStoredFrySauces,
  getStoredStoreHours,
  saveStoredStoreHours,
  getStoredOutlets,
  saveStoredOutlets,
  getStoredAdminSettings,
  saveStoredAdminSettings,
  resetAllAdminDataToDefault,
  fetchAllAdminDataFromServer,
  syncAllAdminDataToServer,
} from "./utils/adminStorage";

export default function App() {
  // Navigation: "landing" (Stitch Link Hub) or "menu" (Full Menu Kiosk Flow)
  const [viewMode, setViewMode] = useState<"landing" | "menu">("landing");

  // Admin Managed Dynamic State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(getStoredMenuItems);
  const [frySizes, setFrySizes] = useState(getStoredFrySizes);
  const [fryFlavours, setFryFlavours] = useState(getStoredFryFlavours);
  const [frySauces, setFrySauces] = useState(getStoredFrySauces);
  const [storeHours, setStoreHours] = useState(getStoredStoreHours);
  const [outlets, setOutlets] = useState(getStoredOutlets);
  const [adminSettings, setAdminSettings] = useState(getStoredAdminSettings);

  // Sync with server once on mount for instant, flicker-free loading and stable text rendering
  useEffect(() => {
    let isMounted = true;
    const syncFromServer = async () => {
      const data = await fetchAllAdminDataFromServer();
      if (isMounted && data) {
        if (data.menuItems) setMenuItems(data.menuItems);
        if (data.frySizes) setFrySizes(data.frySizes);
        if (data.fryFlavours) setFryFlavours(data.fryFlavours);
        if (data.frySauces) setFrySauces(data.frySauces);
        if (data.storeHours) setStoreHours(data.storeHours);
        if (data.outlets) setOutlets(data.outlets);
        if (data.adminSettings) setAdminSettings(data.adminSettings);
      }
    };
    syncFromServer();
    return () => {
      isMounted = false;
    };
  }, []);

  // Category & Filter state inside Menu
  const [activeCategory, setActiveCategory] = useState<MenuCategoryType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);

  // Modals state
  const [isFryBuilderOpen, setIsFryBuilderOpen] = useState(false);
  const [fryBuilderConfig, setFryBuilderConfig] = useState<{
    sizeId?: string;
    flavourId?: string;
    sauceId?: string;
  } | undefined>(undefined);

  const [isMascotChatOpen, setIsMascotChatOpen] = useState(false);
  const [isPhysicalMenuOpen, setIsPhysicalMenuOpen] = useState(false);
  const [isSlipOpen, setIsSlipOpen] = useState(false);
  const [isOutletsOpen, setIsOutletsOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isOrderPlacedOpen, setIsOrderPlacedOpen] = useState(false);
  const [confirmedOrderDetails, setConfirmedOrderDetails] = useState<{
    tokenNumber: string;
    items: CartItem[];
    totalAmount: number;
  } | null>(null);

  // Counter Order Slip items
  const [slipItems, setSlipItems] = useState<CartItem[]>([]);

  // Admin Data Persistence Handlers (saves locally and syncs to server so all users see changes)
  const handleSaveMenuItems = (newItems: MenuItem[]) => {
    setMenuItems(newItems);
    saveStoredMenuItems(newItems);
    syncAllAdminDataToServer();
  };

  const handleSaveFrySizes = (newSizes: any[]) => {
    setFrySizes(newSizes);
    saveStoredFrySizes(newSizes);
    syncAllAdminDataToServer();
  };

  const handleSaveFryFlavours = (newFlavours: any[]) => {
    setFryFlavours(newFlavours);
    saveStoredFryFlavours(newFlavours);
    syncAllAdminDataToServer();
  };

  const handleSaveFrySauces = (newSauces: any[]) => {
    setFrySauces(newSauces);
    saveStoredFrySauces(newSauces);
    syncAllAdminDataToServer();
  };

  const handleSaveStoreHours = (newHours: any) => {
    setStoreHours(newHours);
    saveStoredStoreHours(newHours);
    syncAllAdminDataToServer();
  };

  const handleSaveOutlets = (newOutlets: any[]) => {
    setOutlets(newOutlets);
    saveStoredOutlets(newOutlets);
    syncAllAdminDataToServer();
  };

  const handleSaveAdminSettings = (newSettings: any) => {
    setAdminSettings(newSettings);
    saveStoredAdminSettings(newSettings);
    syncAllAdminDataToServer();
  };

  const handleResetDefaults = () => {
    resetAllAdminDataToDefault();
    setMenuItems(getStoredMenuItems());
    setFrySizes(getStoredFrySizes());
    setFryFlavours(getStoredFryFlavours());
    setFrySauces(getStoredFrySauces());
    setStoreHours(getStoredStoreHours());
    setOutlets(getStoredOutlets());
    setAdminSettings(getStoredAdminSettings());
  };

  // Cart / Counter Slip Handlers
  const handleAddCustomFryToSlip = (order: CustomFryOrder) => {
    const newSlipItem: CartItem = {
      cartId: `slip-fry-${Date.now()}`,
      itemType: "custom-fries",
      item: order,
      quantity: order.quantity,
      unitPrice: Math.round(order.totalPrice / order.quantity),
      specialInstructions: order.specialInstructions,
    };
    setSlipItems((prev) => [...prev, newSlipItem]);
  };

  const handleAddMenuItemToSlip = (item: MenuItem, selectedOptions?: Record<string, string>) => {
    const existingIndex = slipItems.findIndex(
      (c) =>
        c.itemType === "menu-item" &&
        (c.item as MenuItem).id === item.id &&
        JSON.stringify(c.selectedOptions || {}) === JSON.stringify(selectedOptions || {})
    );

    if (existingIndex > -1) {
      setSlipItems((prev) =>
        prev.map((c, idx) => (idx === existingIndex ? { ...c, quantity: c.quantity + 1 } : c))
      );
    } else {
      const newSlipItem: CartItem = {
        cartId: `slip-item-${Date.now()}`,
        itemType: "menu-item",
        item,
        quantity: 1,
        unitPrice: item.price,
        selectedOptions,
      };
      setSlipItems((prev) => [...prev, newSlipItem]);
    }
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setSlipItems((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setSlipItems((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const handleClearSlip = () => {
    setSlipItems([]);
  };

  const handleConfirmSlip = () => {
    if (slipItems.length === 0) return;
    const randomTokenNum = Math.floor(10 + Math.random() * 90);
    const token = `DWZ-${randomTokenNum}`;
    setConfirmedOrderDetails({
      tokenNumber: token,
      items: [...slipItems],
      totalAmount: slipTotalAmount,
    });
    setIsSlipOpen(false);
    setIsOrderPlacedOpen(true);
  };

  const handleDoneOrderPlaced = () => {
    setIsOrderPlacedOpen(false);
    setSlipItems([]);
  };

  const handleOpenFryBuilder = (config?: { sizeId?: string; flavourId?: string; sauceId?: string }) => {
    setFryBuilderConfig(config);
    setIsFryBuilderOpen(true);
  };

  // Phone/browser back button navigation between menu and landing page
  useEffect(() => {
    const handlePopState = () => {
      if (isFryBuilderOpen) return; // Handled by FriesCustomizerModal step-back
      if (isMascotChatOpen) {
        setIsMascotChatOpen(false);
        return;
      }
      if (isPhysicalMenuOpen) {
        setIsPhysicalMenuOpen(false);
        return;
      }
      if (isSlipOpen) {
        setIsSlipOpen(false);
        return;
      }
      if (isOutletsOpen) {
        setIsOutletsOpen(false);
        return;
      }
      if (isAdminOpen) {
        setIsAdminOpen(false);
        return;
      }
      if (viewMode === "menu") {
        setViewMode("landing");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [viewMode, isFryBuilderOpen, isMascotChatOpen, isPhysicalMenuOpen, isSlipOpen, isOutletsOpen, isAdminOpen]);

  // Open Menu Section cleanly
  const handleExploreMenu = () => {
    if (viewMode !== "menu") {
      window.history.pushState({ view: "menu" }, "");
    }
    setViewMode("menu");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenSpecialty = (specialtyKey: string) => {
    if (viewMode !== "menu") {
      window.history.pushState({ view: "menu" }, "");
    }
    setViewMode("menu");
    const item =
      menuItems.find((i) => i.id === specialtyKey) ||
      menuItems.find((i) => i.id === `fries-specialty-${specialtyKey}`) ||
      menuItems.find((i) => i.name.toLowerCase().includes(specialtyKey.toLowerCase()));
    if (item) {
      handleAddMenuItemToSlip(item);
    }
  };

  // Filter items dynamically from admin managed menuItems
  const filteredMenuItems = menuItems.filter((item) => {
    if (vegOnly && !item.veg) return false;
    if (activeCategory !== "all" && activeCategory !== "fries-custom" && item.category !== activeCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      return matchName || matchDesc;
    }
    return true;
  });

  const slipTotalCount = slipItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const slipTotalAmount = slipItems.reduce((acc, curr) => acc + curr.unitPrice * curr.quantity, 0);

  const handleQuickAdd = (reorderItem: any) => {
    if (reorderItem.itemType === "custom-fries") {
      handleAddCustomFryToSlip(reorderItem.item as CustomFryOrder);
    } else {
      handleAddMenuItemToSlip(reorderItem.item as MenuItem, reorderItem.selectedOptions);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#FFF5DC] text-[#38221D] flex flex-col font-body selection:bg-[#DC2626] selection:text-white">
      {/* 1. Dynamic Background Motion Elements */}
      <MotionBackground />

      {/* 2. Main View Mode: Landing Page or Guided Menu */}
      {viewMode === "landing" ? (
        /* LANDING PAGE (Unified Café Brand Experience) */
        <main className="relative z-10 w-full flex-1 flex flex-col items-center px-4 sm:px-6 pt-2 sm:pt-4 pb-14">
          {/* Hero & Brand Storefront Section */}
          <StitchLinkHubHero
            onExploreMenu={handleExploreMenu}
            onOpenPhysicalMenu={() => setIsPhysicalMenuOpen(true)}
            onOpenSpecialty={handleOpenSpecialty}
            onOpenOutlets={() => setIsOutletsOpen(true)}
            storeHours={storeHours}
            menuItems={menuItems}
          />

          {/* Minimal Elegant Café Footer */}
          <footer className="w-full flex flex-col items-center justify-center pt-5 pb-3 text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFCF5] text-[#38221D]/80 text-[11px] font-medium border border-[#D99B8D]/60 shadow-2xs">
              <QrCode className="w-3.5 h-3.5 text-[#DC2626] shrink-0" aria-hidden="true" />
              <span>Scanned at Table • Dwazi French Fries Co. © 2026</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-semibold text-[#38221D]/80">
              <button
                onClick={() => setIsPhysicalMenuOpen(true)}
                className="hover:text-[#DC2626] transition-colors flex items-center gap-1 cursor-pointer"
              >
                <BookOpen className="w-3 h-3 text-[#DC2626]" />
                <span>Original Menu Card</span>
              </button>
              <span>·</span>
              <a
                href="https://www.instagram.com/diazifries/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#DC2626] transition-colors"
              >
                <span>@diazifries</span>
              </a>
              <span>·</span>
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#DC2626] transition-colors font-bold text-[#C83C27]"
              >
                <span>⭐ Google Review</span>
              </a>
              <span>·</span>
              <button
                onClick={() => setIsAdminOpen(true)}
                className="hover:text-[#DC2626] transition-colors text-[#38221D]/70 flex items-center gap-1 cursor-pointer"
                title="Owner / Admin Portal"
              >
                <Lock className="w-3 h-3 text-[#D99B8D]" />
                <span>Owner</span>
              </button>
            </div>
          </footer>
        </main>
      ) : (
        /* GUIDED MENU EXPERIENCE (Fries Step-by-Step, Categories & Other Items) */
        <Suspense
          fallback={
            <div className="w-full max-w-4xl mx-auto px-4 pt-6 flex flex-col items-center justify-center min-h-[50vh]">
              <div className="w-10 h-10 rounded-full border-3 border-[#D99B8D]/40 border-t-[#DC2626] animate-spin" />
            </div>
          }
        >
          <MenuView
            onBackToHub={() => {
              setViewMode("landing");
              setIsSlipOpen(false);
            }}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            vegOnly={vegOnly}
            onToggleVegOnly={() => setVegOnly(!vegOnly)}
            filteredMenuItems={filteredMenuItems}
            frySizes={frySizes}
            onOpenFryBuilder={handleOpenFryBuilder}
            onAddToSlip={handleAddMenuItemToSlip}
            onOpenMascotChat={() => setIsMascotChatOpen(true)}
            onOpenPhysicalMenu={() => setIsPhysicalMenuOpen(true)}
            onOpenSlip={() => setIsSlipOpen(true)}
            slipTotalCount={slipTotalCount}
            slipTotalAmount={slipTotalAmount}
          />
        </Suspense>
      )}

      {/* 3. Potato Chef Mascot with Floating Bob */}
      <CowboyPotatoAssistant onClick={() => setIsMascotChatOpen(true)} />

      {/* 4. Floating Bottom Counter Slip Bar */}
      {viewMode === "menu" && slipItems.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-[#FFFCF5]/95 backdrop-blur-md border-t border-[#D99B8D]/60 shadow-xl p-2.5 sm:p-3 animate-slideUp">
          <div className="max-w-md mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#DC2626] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <Receipt className="w-4 h-4 text-[#F3C64E]" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#38221D] leading-none">
                  {slipTotalCount} item{slipTotalCount > 1 ? "s" : ""} on your Slip
                </div>
                <div className="text-[11px] text-[#38221D]/70 font-medium leading-tight mt-0.5">
                  Total to pay at counter: <span className="font-bold text-[#DC2626]">₹{slipTotalAmount}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsSlipOpen(true)}
              className="px-3.5 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold rounded-xl text-xs shadow-xs transition active:scale-95 flex items-center gap-1.5 cursor-pointer border border-[#B91C1C]"
            >
              <span>View Slip</span>
              <span className="bg-[#F3C64E] text-[#38221D] text-[10px] sm:text-xs px-1.5 py-0.5 rounded-full font-black">
                ₹{slipTotalAmount}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Lazy-Loaded Modals (excluded from initial landing bundle) */}
      <Suspense fallback={null}>
        {isFryBuilderOpen && (
          <FriesCustomizerModal
            isOpen={isFryBuilderOpen}
            onClose={() => setIsFryBuilderOpen(false)}
            onSaveToCounterSlip={handleAddCustomFryToSlip}
            frySizes={frySizes}
            fryFlavours={fryFlavours}
            frySauces={frySauces}
            initialConfig={fryBuilderConfig}
          />
        )}

        {isMascotChatOpen && (
          <MascotChatModal
            isOpen={isMascotChatOpen}
            onClose={() => setIsMascotChatOpen(false)}
            onOpenFryBuilderWithConfig={handleOpenFryBuilder}
            onAddToSlip={handleAddMenuItemToSlip}
          />
        )}

        {isPhysicalMenuOpen && (
          <PhysicalMenuModal
            isOpen={isPhysicalMenuOpen}
            onClose={() => setIsPhysicalMenuOpen(false)}
          />
        )}

        {isSlipOpen && (
          <CounterOrderSlipDrawer
            isOpen={isSlipOpen}
            onClose={() => setIsSlipOpen(false)}
            items={slipItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearSlip={handleClearSlip}
            onQuickAdd={handleQuickAdd}
            onConfirmSlip={handleConfirmSlip}
          />
        )}

        {isOutletsOpen && (
          <OutletsModal
            isOpen={isOutletsOpen}
            onClose={() => setIsOutletsOpen(false)}
            outlets={outlets}
            onOpenAdmin={() => setIsAdminOpen(true)}
          />
        )}

        {isAdminOpen && (
          <AdminPanelModal
            isOpen={isAdminOpen}
            onClose={() => setIsAdminOpen(false)}
            menuItems={menuItems}
            onSaveMenuItems={handleSaveMenuItems}
            frySizes={frySizes}
            onSaveFrySizes={handleSaveFrySizes}
            fryFlavours={fryFlavours}
            onSaveFryFlavours={handleSaveFryFlavours}
            frySauces={frySauces}
            onSaveFrySauces={handleSaveFrySauces}
            storeHours={storeHours}
            onSaveStoreHours={handleSaveStoreHours}
            outlets={outlets}
            onSaveOutlets={handleSaveOutlets}
            adminSettings={adminSettings}
            onSaveAdminSettings={handleSaveAdminSettings}
            onResetDefaults={handleResetDefaults}
          />
        )}

        {confirmedOrderDetails && isOrderPlacedOpen && (
          <OrderPlacedOverlay
            isOpen={isOrderPlacedOpen}
            onClose={() => setIsOrderPlacedOpen(false)}
            items={confirmedOrderDetails.items}
            totalAmount={confirmedOrderDetails.totalAmount}
            tokenNumber={confirmedOrderDetails.tokenNumber}
            onDone={handleDoneOrderPlaced}
          />
        )}
      </Suspense>
    </div>
  );
}
