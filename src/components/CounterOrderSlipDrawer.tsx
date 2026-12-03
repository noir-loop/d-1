import React, { useState, useEffect } from "react";
import { X, Trash2, Plus, Minus, Copy, CheckCheck, ChefHat, Receipt, RotateCcw, Zap, PlusCircle, Sparkles } from "lucide-react";
import { CartItem, CustomFryOrder, MenuItem, OTHER_MENU_ITEMS, FRY_SIZES, FRY_FLAVOURS, FRY_SAUCES, FrySauce } from "../data/menuData";
import { handleImgError } from "../utils/imageUtils";

const REORDER_STORAGE_KEY = "diazi_quick_reorder_items_v3";

export interface QuickReorderItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  itemType: "custom-fries" | "menu-item";
  item: MenuItem | CustomFryOrder;
  selectedOptions?: Record<string, string>;
  image?: string;
  emoji?: string;
}

// Pre-populated default popular items from the official menu
const DEFAULT_REORDER_ITEMS: QuickReorderItem[] = [
  {
    id: "default-reorder-fries-peri",
    name: "Large Peri-Peri Fries Combo",
    subtitle: "Couple Pack • Peri-Peri • Creamy Garlic, Chipotle Style",
    price: 129,
    itemType: "custom-fries",
    emoji: "🍟",
    item: {
      id: "fry-default-peri",
      size: FRY_SIZES[1], // Large (129)
      flavour: FRY_FLAVOURS[0], // Peri-Peri
      sauces: [FRY_SAUCES[1], FRY_SAUCES[0]], // 2 free sauces
      specialInstructions: "Extra crispy please",
      quantity: 1,
      totalPrice: 129,
    },
  },
  {
    id: "default-reorder-frappe",
    name: "Coffee Hazelnut Frappe",
    subtitle: "Premium Coffee blended with smooth roasted Hazelnut flavour",
    price: 149,
    itemType: "menu-item",
    image: OTHER_MENU_ITEMS.find((i) => i.id === "coffee-hazelnut")?.image || "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80",
    item: OTHER_MENU_ITEMS.find((i) => i.id === "coffee-hazelnut") || OTHER_MENU_ITEMS[8],
  },
  {
    id: "default-reorder-toastie",
    name: "Corn Supreme Toastie",
    subtitle: "Sweet Corn Blended With Jalapeno, Olive And Bell Pepper",
    price: 129,
    itemType: "menu-item",
    image: OTHER_MENU_ITEMS.find((i) => i.id === "toastie-corn-supreme")?.image || "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    item: OTHER_MENU_ITEMS.find((i) => i.id === "toastie-corn-supreme") || OTHER_MENU_ITEMS[0],
  },
];

interface CounterOrderSlipDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearSlip: () => void;
  onQuickAdd?: (reorderItem: QuickReorderItem) => void;
  onConfirmSlip?: () => void;
}

export const CounterOrderSlipDrawer: React.FC<CounterOrderSlipDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearSlip,
  onQuickAdd,
  onConfirmSlip,
}) => {
  const [copied, setCopied] = useState(false);
  const [recentItems, setRecentItems] = useState<QuickReorderItem[]>(DEFAULT_REORDER_ITEMS);
  const [addedItemNotice, setAddedItemNotice] = useState<string | null>(null);

  // Load recent orders from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(REORDER_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as QuickReorderItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setRecentItems(parsed.slice(0, 3));
        }
      }
    } catch (e) {
      console.warn("Could not read quick reorder items from localStorage", e);
    }
  }, [isOpen]);

  // Sync active items into recent orders storage whenever slip items update
  useEffect(() => {
    if (items.length > 0) {
      try {
        const newReorders: QuickReorderItem[] = items.map((cartItem) => {
          if (cartItem.itemType === "custom-fries") {
            const fry = cartItem.item as CustomFryOrder;
            return {
              id: `custom-fry-${fry.size.id}-${fry.flavour.id}-${fry.sauces.map(s => s.id).join("-")}`,
              name: `${fry.size.name} ${fry.flavour.name} Fries`,
              subtitle: `Dips: ${fry.sauces.map(s => s.name).join(", ")}`,
              price: cartItem.unitPrice,
              itemType: "custom-fries" as const,
              emoji: "🍟",
              item: fry,
            };
          } else {
            const mi = cartItem.item as MenuItem;
            return {
              id: mi.id,
              name: mi.name,
              subtitle: mi.category.replace("-", " "),
              price: mi.price,
              itemType: "menu-item" as const,
              image: mi.image,
              item: mi,
              selectedOptions: cartItem.selectedOptions,
            };
          }
        });

        // Unique by id, taking up to top 3
        const merged = [...newReorders, ...recentItems];
        const unique = merged.filter((item, pos, self) => self.findIndex((i) => i.id === item.id) === pos).slice(0, 3);

        setRecentItems(unique);
        localStorage.setItem(REORDER_STORAGE_KEY, JSON.stringify(unique));
      } catch (e) {
        console.warn("Could not save quick reorder items", e);
      }
    }
  }, [items]);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, curr) => acc + curr.unitPrice * curr.quantity, 0);

  // Generate plain text formatted for manual counter cashier
  const generateSlipText = () => {
    let text = `🍟 DIAZI FRENCH FRIES CO. - COUNTER ORDER SLIP\n---------------------------------------\n`;
    items.forEach((item, index) => {
      if (item.itemType === "custom-fries") {
        const fry = item.item as CustomFryOrder;
        text += `${index + 1}. ${fry.size.name} Fries (${fry.size.tagline}) x${item.quantity} = ₹${item.unitPrice * item.quantity}\n`;
        text += `   - Flavour: ${fry.flavour.name}\n`;
        text += `   - Free Dips: ${fry.sauces.map((s: FrySauce) => s.name).join(", ")}\n`;
        if (fry.specialInstructions) {
          text += `   - Notes: ${fry.specialInstructions}\n`;
        }
      } else {
        const mi = item.item as MenuItem;
        text += `${index + 1}. ${mi.name} x${item.quantity} = ₹${item.unitPrice * item.quantity}\n`;
        if (item.selectedOptions && Object.keys(item.selectedOptions).length > 0) {
          text += `   - Choice: ${Object.entries(item.selectedOptions).map(([k, v]) => `${k}: ${v}`).join(", ")}\n`;
        }
      }
      text += `\n`;
    });
    text += `---------------------------------------\nEstimated Total at Counter: ₹${subtotal}\n*Please show this slip to cashier*`;
    return text;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateSlipText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuickAddClick = (reorderItem: QuickReorderItem) => {
    if (onQuickAdd) {
      onQuickAdd(reorderItem);
      setAddedItemNotice(`+ Added ${reorderItem.name}`);
      setTimeout(() => setAddedItemNotice(null), 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#FFFCF5] h-full shadow-2xl flex flex-col border-l-4 border-[#DC2626]">
        {/* Header */}
        <div className="bg-[#DC2626] text-white p-4 flex items-center justify-between border-b-2 border-[#B91C1C] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#F3C64E] rounded-xl flex items-center justify-center text-[#38221D] font-black shadow-xs">
              <Receipt className="w-5 h-5 text-[#38221D]" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">Counter Order Slip</h3>
              <p className="text-xs text-[#FFF5DC]">
                Show this slip to the cashier to order manually
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] text-white transition active:scale-95 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Counter Info Banner */}
        <div className="bg-[#FFF5DC] px-4 py-2 border-b border-[#D99B8D] text-xs font-bold text-[#38221D] flex items-center justify-between">
          <span>🧾 Digital Order Sheet</span>
          <span className="text-[11px] text-[#DC2626] bg-[#FFFCF5] border border-[#D99B8D]/60 px-2 py-0.5 rounded-full font-extrabold">
            Manual Counter Pay
          </span>
        </div>

        {/* Toast notification for quick add */}
        {addedItemNotice && (
          <div className="bg-emerald-700 text-white text-xs font-bold px-4 py-1.5 text-center flex items-center justify-center gap-1.5 animate-fadeIn">
            <CheckCheck className="w-4 h-4" />
            <span>{addedItemNotice}</span>
          </div>
        )}

        {/* Items & Quick Re-Order Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FFF5DC]/40">
          {/* Quick Re-Order Horizontal Section (Last 3 items) */}
          <div className="bg-[#FFFCF5] rounded-2xl p-3 border border-[#D99B8D] shadow-2xs">
            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-[#D99B8D]/30">
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#DC2626] fill-[#F3C64E]" />
                <span className="text-xs font-black text-[#38221D] uppercase tracking-wide">
                  Quick Re-order (Last 3 Items)
                </span>
              </div>
              <span className="text-[10px] text-[#38221D] font-bold bg-[#F3C64E] px-2 py-0.5 rounded-full">
                1-Click Add
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {recentItems.map((rItem) => (
                <div
                  key={rItem.id}
                  className="flex items-center justify-between p-2 rounded-xl bg-[#FFF5DC] hover:bg-[#FFFCF5] border border-[#D99B8D]/60 transition-all"
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    {rItem.image ? (
                      <img
                        src={rItem.image}
                        alt={rItem.name}
                        className="w-10 h-10 rounded-lg object-cover border border-[#D99B8D] shrink-0"
                        onError={(e) => handleImgError(e)}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-[#FFF5DC] border border-[#D99B8D] flex items-center justify-center text-lg shrink-0">
                        {rItem.emoji || "🍟"}
                      </div>
                    )}
                    <div className="truncate">
                      <h6 className="text-xs font-black text-[#38221D] truncate leading-tight">
                        {rItem.name}
                      </h6>
                      <p className="text-[10px] text-[#38221D]/70 truncate font-medium">
                        {rItem.subtitle} • <span className="font-bold text-[#DC2626]">₹{rItem.price}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleQuickAddClick(rItem)}
                    className="shrink-0 px-2.5 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] active:scale-95 text-white font-bold rounded-lg text-[11px] flex items-center gap-1 shadow-2xs transition-all cursor-pointer border border-[#B91C1C]"
                    title={`Re-add ${rItem.name}`}
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>+ Add</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Active Slip Items List */}
          {items.length === 0 ? (
            <div className="py-6 flex flex-col items-center justify-center text-center p-4 text-[#38221D]/70 bg-[#FFFCF5] rounded-2xl border border-[#D99B8D]">
              <span className="text-4xl mb-2 animate-bounce">🍟</span>
              <h4 className="text-xs font-black text-[#38221D] mb-1">Your counter slip is empty!</h4>
              <p className="text-[11px] text-[#38221D]/70 max-w-xs mb-3">
                Use the Quick Re-order buttons above or pick items from the menu.
              </p>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-xl text-xs font-black shadow-xs transition active:scale-95 border border-[#B91C1C] cursor-pointer"
              >
                Explore Full Menu
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between pb-1 border-b border-[#D99B8D]/40">
                <span className="text-xs font-extrabold text-[#38221D]">
                  {items.length} item{items.length > 1 ? "s" : ""} on your slip
                </span>
                <button
                  onClick={onClearSlip}
                  className="text-[11px] font-bold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" /> Clear slip
                </button>
              </div>

              {items.map((cartItem) => {
                if (cartItem.itemType === "custom-fries") {
                  const fry = cartItem.item as CustomFryOrder;
                  return (
                    <div
                      key={cartItem.cartId}
                      className="bg-[#FFFCF5] rounded-2xl p-3 border border-[#D99B8D] shadow-2xs relative flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-start gap-2.5">
                          <div className="w-11 h-11 rounded-xl bg-[#FFF5DC] border border-[#D99B8D] flex items-center justify-center text-lg shrink-0">
                            🍟
                          </div>
                          <div>
                            <span className="text-[10px] font-black uppercase text-[#DC2626] block leading-none">
                              Custom 3-Step Fries
                            </span>
                            <h5 className="text-xs font-black text-[#38221D] leading-tight mt-0.5">
                              {fry.size.name} ({fry.size.tagline})
                            </h5>
                            <div className="text-[11px] text-[#38221D]/70 font-semibold mt-1">
                              <div>🧂 Flavour: <span className="text-[#DC2626] font-bold">{fry.flavour.name}</span></div>
                              <div>🥣 Dips: <span className="text-[#38221D] font-bold">{fry.sauces.map((s: FrySauce) => s.name).join(", ")}</span></div>
                              {fry.specialInstructions && (
                                <div className="text-[10px] text-[#38221D]/60 italic mt-0.5 flex items-center gap-1">
                                  <ChefHat className="w-3 h-3 text-[#DC2626] flex-shrink-0" />
                                  <span>"{fry.specialInstructions}"</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-black text-[#DC2626] block">
                            ₹{cartItem.unitPrice * cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onRemoveItem(cartItem.cartId)}
                            className="text-[#38221D]/40 hover:text-[#DC2626] p-1 mt-1 cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Quantity row */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#D99B8D]/30">
                        <span className="text-[11px] text-[#38221D]/60 font-bold">
                          ₹{cartItem.unitPrice} each
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                            className="w-6 h-6 rounded-md bg-[#FFF5DC] hover:bg-[#FFFCF5] text-[#38221D] font-bold flex items-center justify-center cursor-pointer border border-[#D99B8D]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-black text-[#38221D] w-4 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                            className="w-6 h-6 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                } else {
                  const item = cartItem.item as MenuItem;
                  return (
                    <div
                      key={cartItem.cartId}
                      className="bg-[#FFFCF5] rounded-2xl p-3 border border-[#D99B8D] shadow-2xs relative flex flex-col justify-between"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-start gap-2.5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-xl object-cover border border-[#D99B8D]/60 flex-shrink-0"
                            onError={(e) => handleImgError(e, item.category)}
                          />
                          <div>
                            <span className="text-[10px] font-black uppercase text-[#DC2626] block leading-none">
                              {item.category.replace("-", " ")}
                            </span>
                            <h5 className="text-xs font-black text-[#38221D] leading-tight mt-0.5">
                              {item.name}
                            </h5>
                            {cartItem.selectedOptions && Object.keys(cartItem.selectedOptions).length > 0 && (
                              <div className="text-[10px] text-[#38221D]/70 font-semibold mt-1">
                                {Object.entries(cartItem.selectedOptions)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(" • ")}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-black text-[#DC2626] block">
                            ₹{cartItem.unitPrice * cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onRemoveItem(cartItem.cartId)}
                            className="text-[#38221D]/40 hover:text-[#DC2626] p-1 mt-1 cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Quantity row */}
                      <div className="flex items-center justify-between pt-2 border-t border-[#D99B8D]/30">
                        <span className="text-[11px] text-[#38221D]/60 font-bold">
                          ₹{cartItem.unitPrice} each
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                            className="w-6 h-6 rounded-md bg-[#FFF5DC] hover:bg-[#FFFCF5] text-[#38221D] font-bold flex items-center justify-center cursor-pointer border border-[#D99B8D]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-black text-[#38221D] w-4 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                            className="w-6 h-6 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                }
              })}
            </>
          )}
        </div>

        {/* Footer with Total and Copy Text */}
        {items.length > 0 && (
          <div className="p-4 bg-[#FFF5DC] border-t border-[#D99B8D] flex-shrink-0 space-y-2.5">
            <div className="flex justify-between items-center text-base font-black text-[#38221D] pb-2 border-b border-[#D99B8D]/40">
              <span>Total at Counter</span>
              <span className="text-xl text-[#DC2626]">₹{subtotal}</span>
            </div>

            <button
              onClick={handleCopyText}
              className="w-full py-2.5 bg-[#F3C64E] hover:bg-[#eab308] text-[#38221D] font-black rounded-xl text-xs flex items-center justify-center gap-1.5 border border-[#F3C64E] shadow-xs transition active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCheck className="w-4 h-4 text-emerald-700" />
                  <span className="text-emerald-800">Slip copied to clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#DC2626]" />
                  <span>Copy Slip Text to Share / Read Out</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                if (onConfirmSlip) {
                  onConfirmSlip();
                } else {
                  onClose();
                }
              }}
              className="w-full py-3 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black rounded-xl text-xs sm:text-sm shadow-md transition active:scale-95 flex items-center justify-center gap-2 border border-[#B91C1C] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#F3C64E]" />
              <span>Confirm Slip &amp; Generate Token</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

